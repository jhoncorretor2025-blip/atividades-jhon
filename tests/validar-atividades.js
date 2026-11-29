#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const html = read('index.html');
const legacy = read('teste.html');
const tasks = read('assets/js/tasks.js');
const storage = read('assets/js/storage.js');
const backup = read('assets/js/backup.js');
const dashboard = read('assets/js/dashboard.js');
const analytics = read('assets/js/analytics.js');
const css = read('assets/css/app.css');
const structure = read('docs/architecture/estrutura.md');
const tests = read('docs/testing/testes.md');
const versionMarker = '<meta name="delta-version" content="';
const versionStart = html.indexOf(versionMarker);
const version = versionStart<0?'':html.slice(versionStart+versionMarker.length,html.indexOf('"',versionStart+versionMarker.length));
const modules = [
  ['assets/js/tasks.js', tasks],
  ['assets/js/storage.js', storage],
  ['assets/js/backup.js', backup],
  ['assets/js/dashboard.js', dashboard],
  ['assets/js/analytics.js', analytics]
];
const syntax = modules.map(([name,source]) => {
  try { new vm.Script(source,{filename:name}); return true; }
  catch(error) { console.error('Erro de sintaxe em '+name+':',error.message); return false; }
});
const taskRows = tasks.split('\n').filter(line=>line.trimStart().startsWith('{id:"'));
const areaOf = line => {const marker='area:"';const start=line.indexOf(marker);return start<0?'':line.slice(start+marker.length).split('"')[0]};
const workAreas = ['ADM','Comercial','Ambos'];
const workCount = taskRows.filter(line=>workAreas.includes(areaOf(line))).length;
const pendingCount = taskRows.filter(line=>areaOf(line)==='Pendências (variáveis)').length;
const personalCount = taskRows.filter(line=>areaOf(line)==='Ambos'||(!workAreas.includes(areaOf(line))&&areaOf(line)!=='Pendências (variáveis)')).length;
const scriptPaths = [
  './assets/js/tasks.js',
  './assets/js/storage.js',
  './assets/js/backup.js',
  './assets/js/analytics.js',
  './assets/js/dashboard.js'
];
const scriptPositions = scriptPaths.map(p=>html.indexOf(p));
const orderedScripts = scriptPositions.every((p,i)=>p>=0&&(i===0||p>scriptPositions[i-1]));
const hasCacheVersion = p => {
  const marker = p+'?v=';
  const position = html.indexOf(marker);
  if(position<0)return false;
  return /^\d+/.test(html.slice(position+p.length+3));
};
const checks = [
  ['cinco módulos JavaScript existem', modules.every(([name])=>fs.existsSync(path.join(root,name)))],
  ['app.js antigo removido da estrutura', !fs.existsSync(path.join(root,'assets/js/app.js'))],
  ['scripts carregados na ordem correta', orderedScripts],
  ['versão atual no meta e no cabeçalho', !!version && html.includes('aria-label="Versão atual '+version+'"> '+version+'</span>')],
  ['cache-busting atual em CSS e nos cinco módulos', scriptPaths.every(hasCacheVersion) && hasCacheVersion('./assets/css/app.css')],
  ['rodapé informa a versão atual', html.includes(version+' · As classificações de esforço ficam salvas neste navegador.')],
  ['redirecionamento antigo continua compatível', legacy.includes('index.html?v=3.9') && legacy.includes('V3.9')],
  ['ajuda e backup informam a versão atual', dashboard.includes('Versão: '+version+'.') && backup.includes('appVersion:"'+version+'"')],
  ['sintaxe de todos os módulos válida', syntax.every(Boolean)],
  ['97 atividades e IDs essenciais preservados', taskRows.length===97 && tasks.includes('id:"whatsapp-focus"') && tasks.includes('id:"tomar-creatina-20h"') && tasks.includes('id:"personal-atualizacoes-jogos"')],
  ['as três áreas e suas contagens estão preservadas', workCount===35 && personalCount===40 && pendingCount===27 && html.includes('id="chooseWork"') && html.includes('id="choosePersonal"') && html.includes('id="choosePending"')],
  ['contagens dinâmicas por área preservadas', tasks.includes('function updateActivityCounts') && ['generalCount','workCount','personalCount','pendingAreaCount'].every(id=>html.includes('id="'+id+'"'))],
  ['filtro de cada modo preservado', dashboard.includes('if(mode==="work")return workAreas.includes(task.area)') && dashboard.includes('if(mode==="pending")return task.area===pendingArea') && dashboard.includes('if(mode==="personal")return')],
  ['chaves históricas do armazenamento preservadas', storage.includes('"atividades-jhon:"') && storage.includes('"atividades-jhon:skipped:"') && storage.includes('"atividades-jhon:preferences"')],
  ['persistência local de concluídas, puladas e preferências', storage.includes('localStorage.getItem(key()') && storage.includes('localStorage.setItem(key()') && storage.includes('localStorage.setItem(skipKey()')],
  ['backup valida tamanho, estrutura e IDs', backup.includes('file.size>2*1024*1024') && backup.includes('data.schema!=="atividades-jhon-backup"') && backup.includes('validIds.has(id)')],
  ['backup mantém histórico e atividades arquivadas', backup.includes('occurrences:analytics?analytics.getLogs():[]') && backup.includes('archivedIds:analytics?analytics.getArchived():[]') && analytics.includes('restore:(nextLogs,nextArchived)')],
  ['importação mantém compatibilidade com backup anterior', backup.includes('if(data.occurrences!==undefined)') && backup.includes('if(data.archivedIds!==undefined)')],
  ['controles essenciais do painel preservados', ['resetBtn','exportBtn','themeBtn','backupBtn','importBtn','helpBtn','prefsBtn','searchInput','periodFilter','areaFilter','statusFilter','completeVisibleBtn','clearFiltersBtn'].every(id=>html.includes('id="'+id+'"'))],
  ['renderização, filtros e relatórios no dashboard', dashboard.includes('function render()') && dashboard.includes('function filtered()') && dashboard.includes('function renderWeeklyReport()')],
  ['streak atual, recorde e últimos sete dias', html.includes('id="currentStreak"') && html.includes('id="bestStreak"') && dashboard.includes('function getStreakStats()') && dashboard.includes('function renderStreak()') && dashboard.includes('renderStreak();') && css.includes('.streak-panel')],
  ['streak considera dias com ao menos uma atividade concluída', dashboard.includes('value.length)activeDates.add') && dashboard.includes('activeDates.has(today)') && dashboard.includes('activeDates.has(yesterday)')],
  ['análise por período, histórico e ranking preservados', html.includes('id="analyticsPeriod"') && analytics.includes('const periodStart=') && analytics.includes('Frequência por atividade')],
  ['indicadores de taxa de conclusão e média diária', analytics.includes('function completionMetrics(data)') && analytics.includes('distinct/data.length*100') && analytics.includes('periodRows.length/dayCount') && analytics.includes('Taxa de conclusão geral (%)') && analytics.includes('Média diária de conclusões')],
  ['filtros rápidos de Trabalho, Saúde, Estudos e Lazer', ['all','work','health','studies','leisure'].every(category=>html.includes('data-category="'+category+'"')) && analytics.includes('currentCategory=b.dataset.category')],
  ['card de atualização de jogos está na área pessoal', tasks.includes('id:"personal-atualizacoes-jogos"') && tasks.includes('linkLabel:"🔎 Ver atualizações dos jogos no ChatGPT"')],
  ['tema escuro e foco visível preservados', css.includes('body[data-theme="dark"]') && css.includes('button:focus-visible')],
  ['documentação acompanha a versão e as três áreas', structure.includes(version) && structure.includes('97 atividades') && structure.includes('Pendências (variáveis)') && tests.includes('Atividades do Jhon '+version)]
];
let failed=0;
for(const [name,ok] of checks){console.log((ok?'OK  ':'FALHA  ')+name);if(!ok)failed++;}
if(failed){console.error('Falharam '+failed+' verificação(ões).');process.exit(1);}
console.log('Validação estática concluída: '+checks.length+' verificações aprovadas.');
