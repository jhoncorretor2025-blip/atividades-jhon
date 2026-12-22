/* V5.9 — ordenação personalizada dos cards finais da Vida pessoal. */
function applyPrefs(){document.body.dataset.theme=prefs.theme==="dark"?"dark":"light";$("themeBtn").textContent=prefs.theme==="dark"?"☀️ Tema claro":"🌙 Tema escuro";$("themeBtn").setAttribute("aria-pressed",String(prefs.theme==="dark"))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function tags(t){
 let a=[];
 if(t.critical)a.push('<span class="tag criticaltag">🚨 CRÍTICA</span>');
 if(t.attention)a.push('<span class="tag pending">◷ ATENÇÃO (PENDENTE)</span>');
 if(t.period==="Diário")a.push('<span class="tag daily">▤ DIÁRIO</span>');
 if(t.period==="Semanal")a.push('<span class="tag weekly">▤ SEMANAL</span>');
 if(t.period==="Mensal")a.push('<span class="tag weekly">▤ MENSAL</span>');
 if(t.period==="Noturno")a.push('<span class="tag weekly">🌙 NOTURNO</span>');
 if(t.area==="ADM")a.push('<span class="tag admin">💼 ADM</span>');
 if(t.area==="Comercial")a.push('<span class="tag commercial">📣 COMERCIAL</span>');
 if(t.area==="Ambos")a.push('<span class="tag both">💼 📣 ADM &amp; COMERCIAL</span>');
 if(!["ADM","Comercial","Ambos"].includes(t.area))a.push('<span class="tag category">📂 '+escapeHtml(t.area.toLocaleUpperCase("pt-BR"))+'</span>');
 return a.join("");
}
function iconStyle(t){if(t.critical)return "background:#fff0f1;color:#ff3045";if(t.attention)return "background:#fff5d9;color:#bf6b1e";if(t.area==="Comercial")return "background:#dcebff;color:#2475ff";if(!["ADM","Ambos"].includes(t.area))return "background:#e7f8ee;color:#177245";const colors={"status-social":"background:#ffe3f2;color:#e92b8e","pastas-entrada-saida":"background:#fff6be;color:#ad7200","conversa-prestador":"background:#f2e2ff;color:#a52aff","avalyst":"background:#dcebff;color:#3280ff","cobranca-condominio":"background:#ffead4;color:#ff6500","chaves-mural":"background:#fff6be;color:#bd8000","emails":"background:#dcebff;color:#3585ff","planilha":"background:#e2e8f0;color:#53657b","conversas-antigas":"background:#eae6ff;color:#7356ff","etiquetas-interessados":"background:#fff2bd;color:#b47a00","imoveis-antigos":"background:#f4e6ff;color:#a52cff","fotos-vilson":"background:#d0faf1;color:#00a99b","etiquetas-whatsapp":"background:#d1fae5;color:#059669"};return colors[t.id]||"background:#e2eaff;color:#3574ff"}
function isTaskInMode(task,mode){
 const workAreas=["ADM","Comercial","Ambos"];
 const pendingArea="Pendências (variáveis)";
 if(mode==="work")return workAreas.includes(task.area);
 if(mode==="personal")return task.area==="Ambos"||(!workAreas.includes(task.area)&&task.area!==pendingArea);
 if(mode==="pending")return task.area===pendingArea;
 return true;
}
function normalizeActivityText(value){return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR");}
function isMobileFriendlyTask(task){return ["tomar-vitaminas","videos-inscricao-youtube","personal-estudar-gemini"].includes(task.id)||/📱|pelo celular|pelo telefone|no celular|mobile/i.test(String(task.desc||""));}
function isProjectTask(task){return normalizeActivityText([task.title,task.area,task.desc,...(Array.isArray(task.subtasks)?task.subtasks.map(x=>x.label):[])].join(" ")).includes("projet");}
function filtered(){
 const q=normalizeActivityText($("searchInput").value.trim()), period=$("periodFilter").value, area=$("areaFilter")?.value||"all",status=$("statusFilter")?.value||"all", difficultyFilter=$("difficultyFilter")?.value||"all", timeFilter=$("availableTimeFilter")?.value||"all", energyFilter=$("availableEnergyFilter")?.value||"all", quick=window.quickActivityFilter||"all";
 const matching=tasks.filter(t=>{
  if(!isTaskInMode(t,currentMode))return false;
  const isDone=done.has(t.id), isSkipped=skipped.has(t.id);
  return !isTaskArchived(t)&&!isTaskPaused(t)&&(!!q||isTaskVisibleToday(t))&&(!q||normalizeActivityText(t.title+" "+t.desc+" "+t.area).includes(q))&&
  (period==="all"||t.period===period)&&(area==="all"||t.area===area)&&(difficultyFilter==="all"||(difficultyFilter==="unclassified"?!taskDifficulty[t.id]:taskDifficulty[t.id]===difficultyFilter))&&(timeFilter==="all"||(timeFilter==="unclassified"?!taskTimeEstimates[t.id]:timeFilter==="over60"?Number(taskTimeEstimates[t.id])>60:!!taskTimeEstimates[t.id]&&Number(taskTimeEstimates[t.id])<=Number(timeFilter)))&&(energyFilter==="all"||(energyFilter==="unclassified"?!taskEnergy[t.id]:!!taskEnergy[t.id]&&({low:1,medium:2,high:3}[taskEnergy[t.id]]||99)<=({low:1,medium:2,high:3}[energyFilter]||0)))&&
  (status==="all"&&!isSkipped&&!isDone||(status==="done"&&isDone)||(status==="pending"&&!isDone&&!isSkipped)||(status==="attention"&&t.attention&&!isDone&&!isSkipped)||(status==="skipped"&&isSkipped))&&
  (quick==="all"||(quick==="mobile"&&isMobileFriendlyTask(t))||(quick==="avoided"&&(taskDeferralStats[t.id]?.count||0)>=2&&!isDone&&!isSkipped)||(quick==="critical"&&(t.critical||t.priority==="Crítica")&&!isDone&&!isSkipped)||(quick==="projects"&&isProjectTask(t))||(quick==="pending"&&!isDone&&!isSkipped)||(quick==="attention"&&t.attention&&!isDone&&!isSkipped)||(quick==="done"&&isDone));
 });
 const ordered=matching.slice();
 const priorityRank=t=>(t.critical||t.priority==="Crítica")?0:t.urgent?1:t.attention?2:3;
 ordered.sort((a,b)=>priorityRank(a)-priorityRank(b)||(Number(taskTimeEstimates[a.id])||999999)-(Number(taskTimeEstimates[b.id])||999999)||String(a.title).localeCompare(String(b.title),"pt-BR"));
 // Atribui o número uma única vez, antes de mover adiadas para o fim.
 // Assim o cartão mantém seu número original durante toda a volta.
 assignTaskSequence(ordered);
 const deferredOrder=new Map([...deferred].map((id,index)=>[id,index]));
 const movable=ordered.slice();
 movable.sort((a,b)=>{
  const aLater=deferredOrder.has(a.id), bLater=deferredOrder.has(b.id);
  if(aLater!==bLater)return aLater?1:-1;
  if(aLater)return deferredOrder.get(a.id)-deferredOrder.get(b.id);
  return 0;
 });
 // Na Vida pessoal, mantém estas atividades no final e na ordem definida pelo usuário.
 if(currentMode==="personal"){
  // Destaques da Vida pessoal: postagem no início e Muse na quarta posição.
  const moveToPosition=(id,position)=>{
   const index=movable.findIndex(task=>task.id===id);
   if(index<0)return;
   const [task]=movable.splice(index,1);
   movable.splice(Math.min(position,movable.length),0,task);
  };
  moveToPosition("postar-status-pessoal",0);
  moveToPosition("ver-feed-muse",3);
  const personalLastOrder=["usar-codex","estudar-20-min","treino-academia","explorar-ias","rever-projetos-google-studio","manutencao-moto","criar-peca-3d","higiene-sono","organizacao-financeira","deixar-seguir-auto"];
  const personalLastRank=new Map(personalLastOrder.map((id,index)=>[id,index]));
  movable.sort((a,b)=>{
   const aLast=personalLastRank.has(a.id),bLast=personalLastRank.has(b.id);
   if(aLast!==bLast)return aLast?1:-1;
   if(aLast)return personalLastRank.get(a.id)-personalLastRank.get(b.id);
   return 0;
  });
 }
 const result=movable;
 result.sort((a,b)=>priorityRank(a)-priorityRank(b)||((deferredOrder.has(a.id)?1:0)-(deferredOrder.has(b.id)?1:0))||(Number(taskTimeEstimates[a.id])||999999)-(Number(taskTimeEstimates[b.id])||999999));
 if(quick==="mobile")result.sort((a,b)=>(Number(taskTimeEstimates[a.id])||Infinity)-(Number(taskTimeEstimates[b.id])||Infinity));
 return result;
}

function dateKeyOffset(offset){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-offset);
 return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function historyForDate(date){
 const read=(k)=>{try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v:[]}catch{return[]}};
 return {done:new Set(read("atividades-jhon:"+date)),skipped:new Set(read("atividades-jhon:skipped:"+date))};
}
function reportScope(){
 return tasks.filter(t=>!isTaskArchived(t)&&!isTaskPaused(t)&&isTaskVisibleToday(t)&&isTaskInMode(t,currentMode));
}
function renderWeeklyReport(){
 const scope=reportScope(),ids=new Set(scope.map(t=>t.id)),total=scope.length;
 const days=Array.from({length:7},(_,i)=>{
  const date=dateKeyOffset(6-i),data=historyForDate(date);
  const completed=[...data.done].filter(id=>ids.has(id)).length;
  const skippedCount=[...data.skipped].filter(id=>ids.has(id)&&!data.done.has(id)).length;
  const label=new Date(date+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"});
  return {date,label,completed,skipped:skippedCount,pending:Math.max(0,total-completed-skippedCount),rate:total?Math.round(completed/total*100):0};
 });
 const previous=Array.from({length:7},(_,i)=>{
  const date=dateKeyOffset(13-i),data=historyForDate(date);
  return [...data.done].filter(id=>ids.has(id)).length;
 });
 const doneTotal=days.reduce((s,d)=>s+d.completed,0),skipTotal=days.reduce((s,d)=>s+d.skipped,0);
 const rate=total?Math.round(doneTotal/(total*7)*100):0;
 const prevRate=total?Math.round(previous.reduce((s,n)=>s+n,0)/(total*7)*100):0;
 const best=days.reduce((a,b)=>b.completed>a.completed?b:a,days[0]);
 $("weeklyRange").textContent=days[0].label+" a "+days[6].label+" · "+(currentMode==="work"?"Trabalho":currentMode==="personal"?"Vida pessoal":currentMode==="pending"?"Pendências (variáveis)":"Todas as áreas");
 $("weekDone").textContent=doneTotal;
 $("weekSkipped").textContent=skipTotal;
 $("weekRate").textContent=rate+"%";
 $("weekBest").textContent=best&&best.completed?best.label+" ("+best.completed+")":"—";
 const diff=rate-prevRate;
 $("weekComparison").textContent=(diff>0?"▲ +":diff<0?"▼ ":"=")+diff+" pontos percentuais · semana anterior: "+prevRate+"%";
 $("weekComparison").className=diff>0?"positive":diff<0?"negative":"";
 const logs=window.AtividadesJhonAnalytics&&typeof window.AtividadesJhonAnalytics.getLogs==="function"?window.AtividadesJhonAnalytics.getLogs():[];
 const weeklyLogs=logs.filter(row=>ids.has(row.id)&&row.date>=days[0].date&&row.date<=days[6].date);
 let estimatedMinutes=0,estimatedEvents=0,withoutEstimate=0;
 const completionsByArea=new Map(),deferralsByArea=new Map(),projectIds=new Set();
 const taskById=new Map(tasks.map(task=>[task.id,task]));
 const progressArea=task=>["ADM","Comercial","Ambos"].includes(task.area)?"Trabalho":task.area==="Pendências (variáveis)"?"Pendências variáveis":"Vida pessoal";
 weeklyLogs.forEach(row=>{
  const task=taskById.get(row.id);if(!task)return;
  if(taskTimeEstimates[row.id]){estimatedMinutes+=Number(taskTimeEstimates[row.id]);estimatedEvents++;}else withoutEstimate++;
  const area=progressArea(task);completionsByArea.set(area,(completionsByArea.get(area)||0)+1);
  if(task.area==="Projetos"||task.id==="projetos-pessoais"||(Array.isArray(task.subtasks)&&task.subtasks.length))projectIds.add(task.id);
 });
 tasks.forEach(task=>{
  const count=taskDeferralStats[task.id]?.count||0;
  if(count>=2&&!isTaskArchived(task)&&!isTaskPaused(task)){const area=progressArea(task);deferralsByArea.set(area,(deferralsByArea.get(area)||0)+count);}
 });
 const bestArea=[...completionsByArea.entries()].sort((a,b)=>b[1]-a[1])[0];
 const stalledArea=[...deferralsByArea.entries()].sort((a,b)=>b[1]-a[1])[0];
 const timeText=estimatedMinutes>=60?Math.floor(estimatedMinutes/60)+"h "+(estimatedMinutes%60?estimatedMinutes%60+" min":""):estimatedMinutes+" min";
 $("weekEstimatedTime").textContent=estimatedEvents?timeText:"Sem estimativas";
 $("weekTimeNote").textContent=estimatedEvents+" conclusão(ões) com tempo definido · "+withoutEstimate+" sem estimativa";
 $("weekProjectsDone").textContent=String(projectIds.size);
 $("weekProjectsNote").textContent=projectIds.size+" projeto(s)/checklist(s) distintos concluídos";
 $("weekTopArea").textContent=bestArea?bestArea[0]:"Sem dados";
 $("weekTopAreaNote").textContent=bestArea?bestArea[1]+" conclusão(ões) nesta semana":"Ainda não há conclusões nesta semana";
 $("weekStalledArea").textContent=stalledArea?stalledArea[0]:"Nenhuma";
 $("weekStalledAreaNote").textContent=stalledArea?stalledArea[1]+" adiamento(s) repetidos registrados":"Nenhuma área com adiamentos repetidos";
 const max=Math.max(1,...days.map(d=>d.completed));
 $("weeklyDays").innerHTML=days.map(d=>'<div class="weekly-day"><div class="weekly-day-label">'+d.label+'</div><div class="weekly-bar-track"><div class="weekly-bar" style="width:'+Math.round(d.completed/max*100)+'%"></div></div><strong>'+d.completed+'</strong><span>'+d.skipped+' puladas · '+d.rate+'%</span></div>').join("");
}
$("weeklyReportBtn").addEventListener("click",()=>{
 const panel=$("weeklyReport");panel.hidden=!panel.hidden;
 if(!panel.hidden){renderWeeklyReport();panel.scrollIntoView({behavior:"smooth",block:"start"});}
});
$("closeWeeklyReport").addEventListener("click",()=>{$("weeklyReport").hidden=true;});


function getStreakStats(){
 const activeDates=new Set();
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k||!/^atividades-jhon:\d{4}-\d{2}-\d{2}$/.test(k))continue;const value=JSON.parse(localStorage.getItem(k)||"[]");if(Array.isArray(value)&&value.length)activeDates.add(k.slice("atividades-jhon:".length));}}catch{}
 const sorted=[...activeDates].sort();let best=0,run=0,previous=null;
 for(const date of sorted){const current=new Date(date+"T12:00:00");const gap=previous?Math.round((current-previous)/86400000):null;run=gap===1?run+1:1;best=Math.max(best,run);previous=current;}
 const today=localDate(),yesterday=dateKeyOffset(1);let current=0,cursor=activeDates.has(today)?0:activeDates.has(yesterday)?1:null;
 if(cursor!==null){while(activeDates.has(dateKeyOffset(cursor))){current++;cursor++;}}
 const week=Array.from({length:7},(_,i)=>{const date=dateKeyOffset(6-i);return {date,active:activeDates.has(date),label:new Date(date+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","")}});
 return {current,best,week};
}
function renderStreak(){const panel=document.getElementById("currentStreak");if(!panel)return;const stats=getStreakStats();panel.textContent=stats.current;$("bestStreak").textContent=stats.best+" "+(stats.best===1?"dia":"dias");$("streakMessage").textContent=stats.current===0?"Comece sua sequência hoje!":stats.current===1?"Você começou uma nova sequência. Continue amanhã!":"Muito bem! Continue mantendo o ritmo.";$("streakWeek").innerHTML=stats.week.map(d=>'<div class="streak-day '+(d.active?"active":"")+'"><span>'+escapeHtml(d.label)+'</span><i aria-label="'+(d.active?"Dia com atividade":"Sem atividade")+'">'+(d.active?"✓":"·")+'</i></div>').join("");}

function renderRoundPanel(){
 const panel=$("roundPanel");
 if(!panel)return;
 if(!currentMode){panel.hidden=true;return}
 panel.hidden=false;
 const state=getRoundState(currentMode);
 if(finishRoundIfReady(state,currentMode))saveRoundStates();
 const total=state.poolIds.length;
 const processed=state.processedIds.filter(id=>state.poolIds.includes(id)).length;
 $("roundCount").textContent=String(state.completedLaps||0);
 $("roundCurrent").textContent=total?String((state.completedLaps||0)+1):"—";
 $("roundProgress").textContent=processed+" de "+total+" atividades";
 $("roundProgressBar").style.width=total?Math.round(processed/total*100)+"%":"0%";
 $("roundMessage").textContent=total
  ?"Concluir, pular ou adiar conta como etapa. Cards em pausa ficam fora da volta até retornarem."
  :"Não há atividades pendentes nesta fila.";
}
function renderVitaminSubtasks(task,isSkipped){
 if(!Array.isArray(task.subtasks)||!task.subtasks.length)return "";
 const checked=new Set(Array.isArray(subtaskDone[task.id])?subtaskDone[task.id]:[]);
 const completed=task.subtasks.filter(item=>checked.has(item.id)).length;
 return '<div class="subtask-box"><div class="subtask-heading"><strong>'+escapeHtml(task.subtaskTitle||"Checklist de vitaminas")+'</strong><span>'+completed+'/'+task.subtasks.length+'</span></div><div class="subtask-list">'+
  task.subtasks.map(item=>item.link?'<div class="subtask-item project-subtask-item"><input class="subtask-check" type="checkbox" data-task-id="'+escapeHtml(task.id)+'" data-subtask-id="'+escapeHtml(item.id)+'" '+(checked.has(item.id)?'checked':'')+' '+(isSkipped?'disabled':'')+'><span>'+escapeHtml(item.label)+'</span><a class="project-subtask-link" href="'+escapeHtml(item.link)+'" target="_blank" rel="noopener noreferrer">↗ Abrir</a></div>':'<label class="subtask-item"><input class="subtask-check" type="checkbox" data-task-id="'+escapeHtml(task.id)+'" data-subtask-id="'+escapeHtml(item.id)+'" '+(checked.has(item.id)?'checked':'')+' '+(isSkipped?'disabled':'')+'><span>'+escapeHtml(item.label)+'</span></label>').join("")+
  '</div></div>';
}
function refreshArchiveManager(){
 const select=$("archiveTaskSelect"),list=$("archivedTaskList");
 if(!select||!list)return;
 const active=tasks.filter(task=>!isTaskArchived(task));
 const selected=select.value;
 select.innerHTML=active.map(task=>'<option value="'+escapeHtml(task.id)+'">'+escapeHtml(task.title)+'</option>').join("");
 if(selected&&active.some(task=>task.id===selected))select.value=selected;
 const archived=tasks.filter(task=>isTaskArchived(task));
 list.innerHTML=archived.length?archived.map(task=>'<div class="archived-task-row"><span>'+escapeHtml(task.title)+'</span><button class="toolbar-action restore-task-btn" type="button" data-restore-task="'+escapeHtml(task.id)+'">↶ Restaurar</button></div>').join(""):'<p class="archive-empty">Nenhuma atividade arquivada.</p>';
 list.querySelectorAll(".restore-task-btn").forEach(button=>button.addEventListener("click",()=>{
  restoreTask(button.dataset.restoreTask);render();refreshArchiveManager();
  showToast("Atividade restaurada para a rotina. ✅");
 }));
}
function renderSmartHome(){
 const available=tasks.filter(t=>!isTaskArchived(t)&&!isTaskPaused(t)&&isTaskVisibleToday(t));
 const pending=available.filter(t=>!done.has(t.id)&&!skipped.has(t.id));
 const critical=pending.filter(t=>t.critical||t.priority==="Crítica");
 const next=critical[0]||pending.find(t=>t.attention)||pending[0];
 const set=(id,value)=>{const el=$(id);if(el)el.textContent=String(value)};
 set("smartPending",pending.length);set("smartCritical",critical.length);set("smartProjects",available.filter(t=>t.area==="Projetos").length);
 set("smartNextTask",next?next.title:"Tudo em dia! Nenhuma pendência disponível.");
 set("smartHomeMessage",next?"Sugestão baseada em prioridade e atenção.":"Você concluiu todas as atividades disponíveis.");
 const btn=$("smartStartBtn");if(btn){btn.disabled=!next;btn.dataset.next=next?next.id:"";}
}
function renderPlanningControls(task){
 return '<div class="task-planning-controls">'+
  '<label class="task-effort-label">⏱ Tempo <select class="task-duration-select" data-duration-id="'+escapeHtml(task.id)+'" aria-label="Tempo estimado para '+escapeHtml(task.title)+'"><option value="" '+(!taskTimeEstimates[task.id]?"selected":"")+'>Definir</option><option value="5" '+(taskTimeEstimates[task.id]===5?"selected":"")+'>5 min</option><option value="15" '+(taskTimeEstimates[task.id]===15?"selected":"")+'>15 min</option><option value="30" '+(taskTimeEstimates[task.id]===30?"selected":"")+'>30 min</option><option value="60" '+(taskTimeEstimates[task.id]===60?"selected":"")+'>1 hora</option><option value="120" '+(taskTimeEstimates[task.id]===120?"selected":"")+'>Mais de 1 hora</option></select></label>'+
  '<label class="task-effort-label">🔋 Energia <select class="task-energy-select" data-energy-id="'+escapeHtml(task.id)+'" aria-label="Energia necessária para '+escapeHtml(task.title)+'"><option value="" '+(!taskEnergy[task.id]?"selected":"")+'>Definir</option><option value="low" '+(taskEnergy[task.id]==="low"?"selected":"")+'>🪫 Baixa</option><option value="medium" '+(taskEnergy[task.id]==="medium"?"selected":"")+'>⚡ Média</option><option value="high" '+(taskEnergy[task.id]==="high"?"selected":"")+'>🚀 Alta</option></select></label>'+
 '</div>';
}
function renderAvoidingTasksPanel(){
 const panel=$("avoidingTasksPanel"),list=$("avoidingTasksList");
 if(!panel||!list)return;
 const candidates=tasks.filter(t=>isTaskInMode(t,currentMode)&&!isTaskArchived(t)&&!isTaskPaused(t)&&!done.has(t.id)&&!skipped.has(t.id)&&(taskDeferralStats[t.id]?.count||0)>=2)
  .sort((a,b)=>(taskDeferralStats[b.id]?.count||0)-(taskDeferralStats[a.id]?.count||0))
  .slice(0,4);
 panel.hidden=!candidates.length&&window.quickActivityFilter!=="avoided";
 list.innerHTML=candidates.length?candidates.map(t=>'<article class="avoiding-task"><div><strong>'+escapeHtml(t.title)+'</strong><small>Adiada '+taskDeferralStats[t.id].count+' vezes · último adiamento: '+new Date(taskDeferralStats[t.id].lastAt+"T12:00:00").toLocaleDateString("pt-BR")+'</small><p>Primeiro passo: reserve só 5 minutos para abrir a tarefa e avançar uma pequena etapa.</p></div><button class="toolbar-action primary start-five-btn" type="button" data-start-five="'+escapeHtml(t.id)+'">Começar por 5 min</button></article>').join(""):'<div class="empty"><p>Este filtro mostra atividades pendentes adiadas duas vezes ou mais. Nenhuma atividade atende ao critério nesta área agora.</p><button class="toolbar-action" id="avoidedClearFilters" type="button">Limpar filtros</button></div>';
 const clear=$("avoidedClearFilters");if(clear)clear.addEventListener("click",()=>$("clearFiltersBtn").click());
}
function render(){
 document.body.classList.toggle("phone-mode-active",window.quickActivityFilter==="mobile");
 const phoneNotice=$("mobileModeNotice");if(phoneNotice)phoneNotice.hidden=window.quickActivityFilter!=="mobile";
 renderAvoidingTasksPanel();
 const list=filtered(), grid=$("taskGrid");
 const mobileModeCount=$("mobileModeCount");if(mobileModeCount)mobileModeCount.textContent=list.length+" "+(list.length===1?"atividade disponível":"atividades disponíveis");
 renderSmartHome();
 renderSmartHome();
 const scope=tasks.filter(t=>!isTaskArchived(t)&&!isTaskPaused(t)&&isTaskVisibleToday(t)&&isTaskInMode(t,currentMode));
 const dayScope=scope;
 const dayDone=dayScope.filter(t=>done.has(t.id)).length;
 const daySkipped=dayScope.filter(t=>skipped.has(t.id)).length;
 const dayPending=dayScope.length-dayDone-daySkipped;
 const dayCritical=dayScope.filter(t=>(t.critical||t.priority==="Crítica")&&!done.has(t.id)&&!skipped.has(t.id)).length;
 const dayEligible=dayScope.length-daySkipped;
 const dayPct=dayEligible?Math.round(dayDone/dayEligible*100):100;
 $("myDayTotal").textContent=dayScope.length;
 $("myDayDone").textContent=dayDone;
 $("myDayPending").textContent=dayPending;
 $("myDayCritical").textContent=dayCritical;
 $("myDayProgressText").textContent=dayPct+"%";
 $("myDayProgressBar").style.width=dayPct+"%";
 $("myDayMessage").textContent=(currentMode==="general"?"Todas as áreas":currentMode==="work"?"Somente Trabalho":currentMode==="personal"?"Somente Vida pessoal":"Somente Pendências")+". "+(dayPending===0?"Parabéns! Você concluiu tudo que estava disponível.":dayCritical>0?dayPending+" atividades pendentes, incluindo "+dayCritical+" críticas.":"Você tem "+dayPending+" atividades pendentes. Vamos avançar!");

 const executed=scope.filter(t=>done.has(t.id)).length;
 const skippedCount=scope.filter(t=>skipped.has(t.id)).length;
 const pending=scope.length-executed-skippedCount;
 $("summaryTotal").textContent=scope.length;
 $("summaryDone").textContent=executed;
 $("summarySkipped").textContent=skippedCount;
 $("summaryPending").textContent=pending;
 const summaryPct=scope.length?Math.round(executed/scope.length*100):0;
 const summaryPctLabel=$("summaryDonePct"),summaryPctBar=$("summaryProgressBar");
 if(summaryPctLabel)summaryPctLabel.textContent=summaryPct+"% da área concluída";
 if(summaryPctBar)summaryPctBar.style.width=summaryPct+"%";
 $("totalCount").textContent=list.length;
 const completed=list.filter(t=>done.has(t.id)).length;
 $("doneCount").textContent=completed;
 $("pendingCount").textContent=list.filter(t=>t.attention&&!done.has(t.id)&&!skipped.has(t.id)).length;
 const eligible=scope.length-skippedCount;
 const pct=eligible?Math.round(completed/eligible*100):100;
 $("progressText").textContent=pct+"%"; $("progressBar").style.width=pct+"%";
 renderStreak();
 renderRoundPanel();
 refreshArchiveManager();
 $("resultCount").textContent=list.length+" "+(list.length===1?"atividade":"atividades");
 const quickLabels={all:"",pending:"Pendentes",attention:"Atenção",critical:"Críticas",done:"Concluídas",projects:"Projetos",avoided:"Estou adiando",mobile:"Modo celular"};
 const titleBase=currentMode==="work"?"💼 Atividades de trabalho":currentMode==="personal"?"🌱 Atividades da vida pessoal":currentMode==="pending"?"📋 Pendências variáveis":"🌐 Todas as atividades";
 const title=$("taskListTitle");if(title)title.textContent=titleBase+(quickLabels[window.quickActivityFilter||"all"]?" · "+quickLabels[window.quickActivityFilter]:"");
 const bulkButton=$("completeVisibleBtn");if(bulkButton){const bulkCount=list.filter(t=>!done.has(t.id)&&!skipped.has(t.id)).length;bulkButton.textContent="✓ Concluir "+bulkCount+" visíveis";bulkButton.disabled=bulkCount===0;bulkButton.setAttribute("aria-label","Concluir "+bulkCount+" atividades visíveis");}
 const planHint=$("planningFilterHint");if(planHint){const classifiedEffort=tasks.filter(t=>!!taskDifficulty[t.id]).length,classifiedTime=tasks.filter(t=>!!taskTimeEstimates[t.id]).length,classifiedEnergy=tasks.filter(t=>!!taskEnergy[t.id]).length;planHint.hidden=classifiedEffort+classifiedTime+classifiedEnergy>0;planHint.textContent="Ainda não há classificações de esforço, tempo ou energia salvas. Abra “Mais opções” em uma atividade para preencher; os filtros correspondentes começarão a funcionar conforme você classificar.";}
 const countNote=$("countExplanation");if(countNote){const catalog=tasks.length,active=tasks.filter(t=>!isTaskArchived(t)).length,areaCount=scope.length,doneCount=scope.filter(t=>done.has(t.id)).length,skipCount=scope.filter(t=>skipped.has(t.id)).length;countNote.textContent="Catálogo geral: "+catalog+" atividades cadastradas; "+active+" não estão arquivadas. Nesta área: "+areaCount+" elegíveis hoje, com "+doneCount+" concluídas, "+skipCount+" puladas e "+Math.max(0,areaCount-doneCount-skipCount)+" pendentes. A lista mostra "+list.length+" após os filtros. A soma dos cartões de áreas pode passar do total geral porque atividades “Ambos” aparecem em Trabalho e Vida pessoal; diferenças adicionais vêm de itens arquivados, pausados ou fora da programação de hoje."; }
 grid.innerHTML=list.length?list.map((t,index)=>{
  const number=String(index+1);
  const isDone=done.has(t.id), isSkipped=skipped.has(t.id), isDeferred=deferred.has(t.id);
  const occurrenceCount=window.AtividadesJhonAnalytics&&typeof window.AtividadesJhonAnalytics.countOccurrences==="function"?window.AtividadesJhonAnalytics.countOccurrences(t.id):0;
  return '<article class="task '+(isSkipped?' skipped':'')+(t.critical?'critical':t.urgent?'urgent':'')+(isDone?' done':'')+'">'+
   '<span class="task-number" aria-label="Atividade '+number+' de '+list.length+'">'+number+'</span>'+
   '<div class="task-side"><div class="task-icon" style="'+iconStyle(t)+'">'+escapeHtml(t.icon)+'</div>'+(isDone||isSkipped?'':'<button class="pause-btn" type="button" data-pause="'+escapeHtml(t.id)+'" aria-label="Dar uma pausa de 15 dias em '+escapeHtml(t.title)+'" title="Suspender esta atividade por 15 dias">⏸ Dar uma pausa</button>')+'</div>'+
   '<div class="task-main"><div class="title-line"><h4 class="task-title">'+escapeHtml(t.title)+'</h4></div>'+
   '<div class="tags">'+tags(t)+'<span class="tag occurrence-count-tag" title="Total de conclusões registradas, incluindo repetições">🔁 '+occurrenceCount+'x</span>'+(isMobileFriendlyTask(t)?'<span class="tag mobile-task-tag">📱 Pode fazer pelo celular</span>':'')+(taskTimeEstimates[t.id]?'<span class="tag time-estimate-tag">⏱ '+(Number(taskTimeEstimates[t.id])>60?'60+ min':taskTimeEstimates[t.id]+' min')+'</span>':'')+(taskEnergy[t.id]?'<span class="tag energy-estimate-tag">🔋 '+({low:'Energia baixa',medium:'Energia média',high:'Energia alta'}[taskEnergy[t.id]])+'</span>':'')+((taskDeferralStats[t.id]?.count||0)>=2?'<span class="tag avoided-tag">🧱 Adiada '+taskDeferralStats[t.id].count+'x</span>':'')+(isSkipped?'<span class="tag skipped-tag">⏭ PULADA</span>':'')+(isDeferred?'<span class="tag deferred-tag">🕒 MAIS TARDE</span>':'')+'</div><div class="state"><span class="dot"></span>'+escapeHtml(t.critical||t.priority==="Crítica"?"Prioridade máxima":t.priority)+'</div><details class="task-more"><summary>＋ Mais opções</summary><label class="task-effort-label" aria-label="Classificar esforço de execução">Esforço <select class="task-effort-select" data-difficulty-id="'+escapeHtml(t.id)+'" aria-label="Esforço para '+escapeHtml(t.title)+'"><option value="" '+(!taskDifficulty[t.id]?"selected":"")+'>Definir</option><option value="easy" '+(taskDifficulty[t.id]==="easy"?"selected":"")+'>🟢 Fácil / rápido</option><option value="hard" '+(taskDifficulty[t.id]==="hard"?"selected":"")+'>🔴 Difícil / demorado</option></select></label>'+
   (t.link?'<a class="task-link" href="'+escapeHtml(t.link)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.linkLabel||"↗ Abrir link")+"</a>": "")+(t.desc?'<details class="task-description"><summary>Ver descrição</summary><p class="task-desc">'+escapeHtml(t.desc)+'</p></details>':'')+renderPlanningControls(t)+'</details>'+renderVitaminSubtasks(t,isSkipped)+'</div>'+
   '<div class="task-actions"><label class="complete-task-control"><input class="check" type="checkbox" aria-label="Marcar '+escapeHtml(t.title)+' como concluída" data-id="'+escapeHtml(t.id)+'" '+(isDone?'checked':'')+' '+(isSkipped?'disabled':'')+'><span>'+(isDone?'✓ Concluída':'✓ Concluir')+'</span></label><button class="skip-btn" type="button" data-skip="'+escapeHtml(t.id)+'" aria-label="'+(isSkipped?'Retomar':'Pular')+' '+escapeHtml(t.title)+'">'+(isSkipped?'↶ Retomar':'⏭ Pular')+'</button>'+(isDone||isSkipped?'':'<button class="defer-btn" type="button" data-defer="'+escapeHtml(t.id)+'" aria-label="Ver mais tarde: '+escapeHtml(t.title)+'">🕒 Ver mais tarde</button>')+'</div></article>';
 }).join(""):'<div class="empty"><p>Nenhuma atividade encontrada com os filtros atuais. A combinação de busca, frequência, esforço, tempo ou energia pode não ter resultados.</p><button class="toolbar-action" id="emptyClearFilters" type="button">Limpar filtros</button></div>';
 const emptyClear=$("emptyClearFilters");if(emptyClear)emptyClear.addEventListener("click",()=>$("clearFiltersBtn").click());
 grid.querySelectorAll(".task-effort-select").forEach(el=>el.addEventListener("change",()=>{const id=el.dataset.difficultyId;if(!id)return;if(el.value)taskDifficulty[id]=el.value;else delete taskDifficulty[id];saveTaskDifficulty();showToast("Classificação de esforço salva. ✅");render();}));
 grid.querySelectorAll(".task-duration-select").forEach(el=>el.addEventListener("change",()=>{const id=el.dataset.durationId;if(!id)return;if(el.value)taskTimeEstimates[id]=Number(el.value);else delete taskTimeEstimates[id];saveTaskTimeEstimates();showToast("Tempo estimado salvo. ⏱️");render();}));
 grid.querySelectorAll(".task-energy-select").forEach(el=>el.addEventListener("change",()=>{const id=el.dataset.energyId;if(!id)return;if(el.value)taskEnergy[id]=el.value;else delete taskEnergy[id];saveTaskEnergy();showToast("Energia necessária salva. 🔋");render();}));
 grid.querySelectorAll(".start-five-btn").forEach(el=>el.addEventListener("click",()=>{const id=el.dataset.startFive,task=tasks.find(item=>item.id===id);if(!task)return;window.quickActivityFilter="all";document.querySelectorAll("[data-quick]").forEach(item=>{item.classList.toggle("active",item.dataset.quick==="all");item.setAttribute("aria-pressed",String(item.dataset.quick==="all"));});$("searchInput").value=task.title;$("availableTimeFilter").value="all";$("availableEnergyFilter").value="all";render();$("taskGrid").scrollIntoView({behavior:"smooth",block:"start"});showToast("Comece com apenas 5 minutos. O primeiro passo já conta!");}));

 grid.querySelectorAll(".skip-btn").forEach(el=>el.addEventListener("click",()=>{
  const id=el.dataset.skip;
  let roundResult;
  if(skipped.has(id)){
   skipped.delete(id);roundResult=registerRoundAction(id,"undo",currentMode);
   showToast("Atividade voltou para a lista.");
  }else{
   skipped.add(id);done.delete(id);roundResult=registerRoundAction(id,"skip",currentMode);
   showToast("Atividade pulada. Você pode retomá-la depois.");
  }
  deferred.delete(id);saveDeferred();saveSkipped();saveDone();render();
  if(roundResult&&roundResult.completed)showToast("Volta "+roundResult.state.completedLaps+" concluída! Nova volta iniciada.");
 }));
 grid.querySelectorAll(".pause-btn").forEach(el=>el.addEventListener("click",()=>{
  const id=el.dataset.pause,task=tasks.find(item=>item.id===id);
  if(!task)return;
  if(!confirm('Dar uma pausa de 15 dias em "'+task.title+'"? A atividade ficará oculta e voltará automaticamente depois desse período.'))return;
  const resumeDate=pauseTask(id);
  if(!resumeDate){showToast("Não foi possível salvar a pausa. Tente novamente.");return}
  render();
  const formattedDate=new Date(resumeDate+"T12:00:00").toLocaleDateString("pt-BR");
  showToast("Pausa de 15 dias ativada. A atividade volta em "+formattedDate+". ⏸");
 }));
 grid.querySelectorAll(".defer-btn").forEach(el=>el.addEventListener("click",()=>{
  const id=el.dataset.defer;
  deferred.delete(id);deferred.add(id);saveDeferred();recordTaskDeferral(id);
  const roundResult=registerRoundAction(id,"defer",currentMode);
  render();
  showToast(roundResult.completed?"Volta "+roundResult.state.completedLaps+" concluída! Nova volta iniciada.":"Atividade enviada para o final das pendências. 🕒");
 }));
 grid.querySelectorAll(".subtask-check").forEach(el=>el.addEventListener("change",()=>{
  const taskId=el.dataset.taskId,subtaskId=el.dataset.subtaskId,task=tasks.find(item=>item.id===taskId);
  if(!task||!Array.isArray(task.subtasks))return;
  const checked=new Set(Array.isArray(subtaskDone[taskId])?subtaskDone[taskId]:[]);
  if(el.checked)checked.add(subtaskId);else checked.delete(subtaskId);
  subtaskDone[taskId]=[...checked];
  const allComplete=task.subtasks.every(item=>checked.has(item.id));
  const wasDone=done.has(taskId);
  let roundResult=null,occurrenceSaved=true;
  if(allComplete){
   done.add(taskId);deferred.delete(taskId);
   if(!wasDone){
    const analytics=window.AtividadesJhonAnalytics;
    occurrenceSaved=!!(analytics&&typeof analytics.recordOccurrence==="function"&&analytics.recordOccurrence(taskId,"subtask"));
   }
   if(!wasDone)roundResult=registerRoundAction(taskId,"done",currentMode);
  }else if(wasDone){
   done.delete(taskId);
   registerRoundAction(taskId,"undo",currentMode);
  }
  saveSubtaskDone();saveDeferred();saveDone();render();
  if(allComplete)showToast(!occurrenceSaved?"Checklist concluído, mas não foi possível salvar a contagem no histórico. Verifique o armazenamento do navegador.":(roundResult&&roundResult.completed?"Volta "+roundResult.state.completedLaps+" concluída! Nova volta iniciada.":"Todas as vitaminas marcadas! Card concluído. ✅"));
  else showToast("Item atualizado no checklist.");
 }));
 grid.querySelectorAll(".check").forEach(el=>el.addEventListener("change",()=>{
  const id=el.dataset.id,task=tasks.find(item=>item.id===id);
  if(el.checked){
   done.add(id);
   if(task&&Array.isArray(task.subtasks))subtaskDone[id]=task.subtasks.map(item=>item.id);
   deferred.delete(id);
   const analytics=window.AtividadesJhonAnalytics;
   const occurrenceSaved=!!(analytics&&typeof analytics.recordOccurrence==="function"&&analytics.recordOccurrence(id,"card"));
   const roundResult=registerRoundAction(id,"done",currentMode);
   saveSubtaskDone();saveDeferred();saveDone();render();
   showToast(!occurrenceSaved?"Atividade concluída, mas não foi possível salvar a contagem no histórico. Verifique o armazenamento do navegador.":(roundResult.completed?"Volta "+roundResult.state.completedLaps+" concluída! Nova volta iniciada.":"Atividade concluída! ✅"));
  }else{
   done.delete(id);
   if(task&&Array.isArray(task.subtasks))subtaskDone[id]=[];
   registerRoundAction(id,"undo",currentMode);
   saveSubtaskDone();saveDeferred();saveDone();render();
   showToast("Atividade voltou para pendente.");
  }
 }));
}
$("themeBtn").addEventListener("click",()=>{prefs.theme=prefs.theme==="dark"?"light":"dark";try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{}applyPrefs();showToast("Tema atualizado.")});
$("helpBtn").addEventListener("click",()=>{const p=$("helpPanel");if(!p)return;p.hidden=!p.hidden;if(!p.hidden)p.scrollIntoView({behavior:"smooth",block:"start"});});
$("closeHelp").addEventListener("click",()=>$("helpPanel").hidden=true);
$("prefsBtn").addEventListener("click",()=>{if(!confirm("Restaurar apenas as preferências visuais para o padrão claro? As atividades concluídas não serão alteradas."))return;prefs={theme:"light"};try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{}applyPrefs();showToast("Preferências restauradas.")});
$("archiveSettingsBtn").addEventListener("click",()=>{
 const panel=$("archiveSettings");panel.hidden=!panel.hidden;
 if(!panel.hidden){refreshArchiveManager();panel.scrollIntoView({behavior:"smooth",block:"start"});}
});
$("closeArchiveSettings").addEventListener("click",()=>{$("archiveSettings").hidden=true;});
$("archiveTaskBtn").addEventListener("click",()=>{
 const id=$("archiveTaskSelect").value;
 if(!id){showToast("Escolhe uma atividade para arquivar.");return}
 if(!confirm("Arquivar esta atividade? Ela deixará de aparecer na rotina, mas poderá ser restaurada depois."))return;
 archiveTask(id);render();refreshArchiveManager();
 showToast("Atividade arquivada. Ela pode ser restaurada quando precisares.");
});
function formatScheduleRanges(ranges){
 return (ranges||[]).map(r=>String(r.start).padStart(2,"0")+"-"+String(r.end).padStart(2,"0")).join(", ");
}
function parseScheduleRanges(value){
 const raw=value.trim();
 if(!raw)return [];
 const parts=raw.split(/[,;]+/).map(part=>part.trim()).filter(Boolean);
 const parsed=[];
 for(const part of parts){
  const match=part.match(/^(\d{1,2})\s*-\s*(\d{1,2})$/);
  if(!match)throw new Error("Use intervalos no formato 05-07, 12-13.");
  const start=Number(match[1]),end=Number(match[2]);
  if(start<1||end>31||start>end)throw new Error("Os dias devem estar entre 1 e 31, e o início não pode ser maior que o fim.");
  parsed.push({start,end});
 }
 return parsed;
}
function refreshScheduleEditor(){
 const select=$("scheduleTaskSelect"), input=$("scheduleRangesInput"), feedback=$("scheduleFeedback");
 if(!select||!input)return;
 const current=select.value||tasks[0]?.id;
 select.innerHTML=tasks.map(t=>'<option value="'+escapeHtml(t.id)+'">'+escapeHtml(t.title)+'</option>').join("");
 if(current&&tasks.some(t=>t.id===current))select.value=current;
 const ranges=taskSchedules[select.value];
 input.value=Array.isArray(ranges)?formatScheduleRanges(ranges):"";
 if(feedback)feedback.textContent=Array.isArray(ranges)&&ranges.length?"Ativa: aparece nos dias "+formatScheduleRanges(ranges)+".":"Sem regra: aparece todos os dias.";
}
$("scheduleSettingsBtn").addEventListener("click",()=>{
 const panel=$("scheduleSettings");panel.hidden=!panel.hidden;
 if(!panel.hidden){refreshScheduleEditor();panel.scrollIntoView({behavior:"smooth",block:"start"});}
});
$("closeScheduleSettings").addEventListener("click",()=>{$("scheduleSettings").hidden=true;});
$("scheduleTaskSelect").addEventListener("change",refreshScheduleEditor);
$("saveScheduleBtn").addEventListener("click",()=>{
 try{
  const ranges=parseScheduleRanges($("scheduleRangesInput").value);
  const id=$("scheduleTaskSelect").value;
  if(!ranges.length){showToast("Informe pelo menos um intervalo de dias.");return}
  taskSchedules[id]=ranges;
  if(!saveTaskSchedules())return;
  refreshScheduleEditor();render();
  $("scheduleFeedback").textContent="Datas salvas. Esta atividade só aparecerá nos dias configurados.";
  showToast("Configuração de datas salva. ✅");
 }catch(error){$("scheduleFeedback").textContent=error.message;showToast(error.message);}
});
$("clearScheduleBtn").addEventListener("click",()=>{
 const id=$("scheduleTaskSelect").value;
 delete taskSchedules[id];
 if(!saveTaskSchedules())return;
 refreshScheduleEditor();render();
 $("scheduleFeedback").textContent="Regra removida: esta atividade aparecerá todos os dias.";
 showToast("A atividade voltará a aparecer todos os dias.");
});

let toastTimer;
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
$("completeVisibleBtn").addEventListener("click",()=>{
 const visible=filtered().filter(t=>!done.has(t.id)&&!skipped.has(t.id));
 if(!visible.length){showToast("Não há atividades pendentes visíveis.");return}
 if(!confirm("Concluir "+visible.length+" atividade(s) visíveis? Essa ação marcará todas como concluídas."))return;
 let historySaved=true;
 visible.forEach(t=>{
  done.add(t.id);skipped.delete(t.id);deferred.delete(t.id);
  if(Array.isArray(t.subtasks))subtaskDone[t.id]=t.subtasks.map(item=>item.id);
  const analytics=window.AtividadesJhonAnalytics;
  if(!(analytics&&typeof analytics.recordOccurrence==="function"&&analytics.recordOccurrence(t.id,"bulk")))historySaved=false;
 });
 const roundResult=registerRoundActions(visible.map(t=>t.id),"done",currentMode);
 saveSubtaskDone();saveSkipped();saveDeferred();saveDone();render();
 showToast(!historySaved?"Atividades concluídas, mas não foi possível salvar todo o histórico. Verifique o armazenamento do navegador.":(roundResult.completed?"Volta "+roundResult.state.completedLaps+" concluída! Nova volta iniciada.":visible.length+" atividade(s) concluída(s). ✅"));
});
function saveUiState(){try{localStorage.setItem("jhon-activities-ui-state-v732",JSON.stringify({mode:currentMode,quick:window.quickActivityFilter||"all",search:$("searchInput").value,period:$("periodFilter").value,difficulty:$("difficultyFilter").value,time:$("availableTimeFilter").value,energy:$("availableEnergyFilter").value}));}catch{}}
function restoreUiState(modeOverride){try{const v=JSON.parse(localStorage.getItem("jhon-activities-ui-state-v732")||"null")||{};const mode=modeOverride||v.mode;if(!["general","work","personal","pending"].includes(mode))return false;currentMode=mode;window.quickActivityFilter=["all","pending","attention","critical","done","projects","avoided","mobile"].includes(v.quick)?v.quick:"all";$("searchInput").value=v.search||"";$("periodFilter").value=v.period||"all";$("difficultyFilter").value=v.difficulty||"all";$("availableTimeFilter").value=v.time||"all";$("availableEnergyFilter").value=v.energy||"all";$("modeChooser").hidden=true;$("activityWorkspace").hidden=false;const labels={general:["ROTINA COMPLETA","Todas as atividades","🌐 Todas as atividades"],work:["ROTINA PROFISSIONAL","Atividades de trabalho","💼 Atividades de trabalho"],personal:["ROTINA PESSOAL","Vida pessoal","🌱 Atividades da vida pessoal"],pending:["PENDÊNCIAS VARIÁVEIS","Pendências (variáveis)","📋 Pendências variáveis"]};const x=labels[currentMode];$("workspaceEyebrow").textContent=x[0];$("workspaceTitle").textContent=x[1];$("taskListTitle").textContent=x[2];document.querySelectorAll("[data-quick]").forEach(b=>{b.classList.toggle("active",b.dataset.quick===window.quickActivityFilter);b.setAttribute("aria-pressed",String(b.dataset.quick===window.quickActivityFilter));});return true;}catch{return false;}}
function chooseMode(mode){
 currentMode=mode;
 history.pushState({activityMode:mode},"","#area="+mode);
 window.quickActivityFilter="all";document.querySelectorAll("[data-quick]").forEach(item=>{item.classList.toggle("active",item.dataset.quick==="all");item.setAttribute("aria-pressed",String(item.dataset.quick==="all"));});
 $("modeChooser").hidden=true;
 $("activityWorkspace").hidden=false;
 const isWork=mode==="work";
 const isGeneral=mode==="general";
 const isPending=mode==="pending";
 $("workspaceEyebrow").textContent=isGeneral?"ROTINA COMPLETA":isWork?"ROTINA PROFISSIONAL":isPending?"PENDÊNCIAS VARIÁVEIS":"ROTINA PESSOAL";
 $("workspaceTitle").textContent=isGeneral?"Todas as atividades":isWork?"Atividades de trabalho":isPending?"Pendências (variáveis)":"Vida pessoal";
 $("taskListTitle").textContent=isGeneral?"🌐 Todas as atividades":isWork?"💼 Atividades de trabalho":isPending?"📋 Pendências variáveis":"🌱 Atividades da vida pessoal";
 $("periodFilter").value="all";
 $("difficultyFilter").value="all";
 $("availableTimeFilter").value="all";
 $("availableEnergyFilter").value="all";
 $("searchInput").value="";
 saveUiState();
 render();
 window.scrollTo({top:0,behavior:"smooth"});
}
$("chooseGeneral").addEventListener("click",()=>chooseMode("general"));
$("chooseWork").addEventListener("click",()=>chooseMode("work"));
$("choosePersonal").addEventListener("click",()=>chooseMode("personal"));
 $("choosePending").addEventListener("click",()=>chooseMode("pending"));
function goHome(){
 currentMode=null;
 history.pushState({activityMode:null},"",location.pathname);
 try{localStorage.removeItem("jhon-activities-ui-state-v732")}catch{}
 $("activityWorkspace").hidden=true;
 $("modeChooser").hidden=false;
 $("searchInput").value="";
 $("periodFilter").value="all";


 $("difficultyFilter").value="all";
 $("availableTimeFilter").value="all";
 $("availableEnergyFilter").value="all";
 render();
 window.scrollTo({top:0,behavior:"smooth"});
}
$("homeLink").addEventListener("click",event=>{
 event.preventDefault();
 goHome();
});
$("changeModeBtn").addEventListener("click",goHome);
$("clearFiltersBtn").addEventListener("click",()=>{
 $("searchInput").value="";
 $("periodFilter").value="all";
 
 
 $("difficultyFilter").value="all";
 $("availableTimeFilter").value="all";
 $("availableEnergyFilter").value="all";
 saveUiState();
 window.quickActivityFilter="all";document.querySelectorAll("[data-quick]").forEach(b=>{b.classList.toggle("active",b.dataset.quick==="all");b.setAttribute("aria-pressed",String(b.dataset.quick==="all"));});
 render();showToast("Filtros limpos.");
});
window.quickActivityFilter="all";
document.querySelectorAll("[data-quick]").forEach(button=>button.addEventListener("click",()=>{window.quickActivityFilter=button.dataset.quick;saveUiState();document.querySelectorAll("[data-quick]").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});render();}));
$("smartStartBtn").addEventListener("click",()=>{const id=$("smartStartBtn").dataset.next;if(!id)return;if(!currentMode)chooseMode("general");window.quickActivityFilter="all";document.querySelectorAll("[data-quick]").forEach(item=>item.classList.toggle("active",item.dataset.quick==="all"));$("searchInput").value=tasks.find(t=>t.id===id)?.title||"";render();$("taskGrid").scrollIntoView({behavior:"smooth",block:"start"});});
$("openSyncSettings").addEventListener("click",()=>{const p=$("syncSettings");p.hidden=!p.hidden;if(!p.hidden)p.scrollIntoView({behavior:"smooth",block:"start"});});
$("closeSyncSettings").addEventListener("click",()=>{$("syncSettings").hidden=true;});
$("searchInput").addEventListener("input",()=>{saveUiState();render();});
["periodFilter","difficultyFilter","availableTimeFilter","availableEnergyFilter"].forEach(id=>$(id)?.addEventListener("change",()=>{saveUiState();render();}));
$("resetBtn").addEventListener("click",()=>{if(!confirm("Desmarcar todas as atividades de hoje e limpar a fila de adiadas?"))return;done.clear();skipped.clear();deferred.clear();subtaskDone={};resetTaskSequence();resetRoundStates();saveSubtaskDone();saveDone();saveSkipped();saveDeferred();render();showToast("Atividades do dia reiniciadas.")});
$("exportBtn").addEventListener("click",()=>{
 const lines=["ATIVIDADES DO JHON — TRABALHO E ROTINA PESSOAL", "Data: "+new Date().toLocaleDateString("pt-BR"),""];
 tasks.forEach(t=>lines.push((done.has(t.id)?"[x] ":skipped.has(t.id)?"[PULADA] ":"[ ] ")+t.title+" | "+t.period+" | "+t.area+" | "+t.priority+" | Esforço: "+(taskDifficulty[t.id]==="easy"?"Fácil / rápido":taskDifficulty[t.id]==="hard"?"Difícil / demorado":"Não classificado")+(t.desc?"\n    "+t.desc:"")));
 const blob=new Blob(["\ufeff"+lines.join("\n")],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="atividades-trabalho-"+localDate()+".txt";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);showToast("Resumo exportado.");
});
$("todayLabel").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
function setupResponsiveNavigation(){
 const progress=document.getElementById("progressDetails");
 const tools=document.getElementById("toolsDetails");
 if(!progress||!tools)return;
 const mobile=window.matchMedia("(max-width:760px)");
 const sync=()=>{
  if(mobile.matches){progress.open=false;tools.open=false;}
  else{progress.open=true;tools.open=true;}
 };
 sync();
 if(typeof mobile.addEventListener==="function")mobile.addEventListener("change",sync);
 else if(typeof mobile.addListener==="function")mobile.addListener(sync);
}
setupResponsiveNavigation();
window.addEventListener("popstate",()=>{const m=location.hash.startsWith("#area=")?location.hash.slice(6):null;if(["general","work","personal","pending"].includes(m)){currentMode=m;restoreUiState(m);render();}else{currentMode=null;$("activityWorkspace").hidden=true;$("modeChooser").hidden=false;render();}});
if(location.hash.startsWith("#area=")){const initialMode=location.hash.slice(6);if(["general","work","personal","pending"].includes(initialMode)){currentMode=initialMode;restoreUiState(initialMode);}}else restoreUiState();
/* V7.31: lista em primeiro plano; indicadores repetidos reunidos em um único bloco recolhível. */
(()=>{const day=document.querySelector(".my-day-panel"),chooser=document.getElementById("modeChooser"),workspace=document.getElementById("activityWorkspace"),smart=document.getElementById("smartHomePanel"),progress=document.getElementById("progressDetails"),tools=document.getElementById("toolsDetails"),summary=document.querySelector(".activity-summary-wrap"),round=document.getElementById("roundPanel"),grid=document.getElementById("taskGrid");if(day&&chooser)day.after(chooser);if(chooser&&workspace)chooser.after(workspace);if(grid){const details=document.createElement("details");details.className="mobile-collapsible consolidated-summary";details.id="consolidatedSummary";details.innerHTML='<summary class="mobile-collapsible-summary"><span>📊 Resumos e indicadores</span><span class="collapse-hint">Pendências, críticas e progresso</span></summary><div class="mobile-collapsible-content" id="consolidatedSummaryContent"></div>';grid.after(details);const content=details.querySelector("#consolidatedSummaryContent");[smart,progress,summary,round].forEach(el=>{if(el)content.appendChild(el);});}if(grid&&tools)grid.closest("#activityWorkspace")?.after(tools);})();
updateActivityCounts();
applyPrefs();
render();
