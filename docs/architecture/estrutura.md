# Atividades do Jhon — arquitetura V7.24

## Estrutura do repositório
- `index.html`: entrada do GitHub Pages, seleção das áreas e interface.
- `teste.html`: redirecionamento compatível com endereço antigo.
- `assets/css/app.css`: estilos, temas e responsividade.
- `assets/js/tasks.js`: catálogo das 97 atividades e contagens por área.
- `assets/js/storage.js`: estado diário, preferências, datas, pausas e persistência local.
- `assets/js/backup.js`: exportação e restauração do backup JSON.
- `assets/js/dashboard.js`: interface, filtros, marcações, relatórios, streak e ações.
- `assets/js/analytics.js`: ocorrências, ranking, histórico e classificação.
- `tests/validar-atividades.js`: validação estática, de sintaxe e de integridade das áreas.
- `.github/workflows/validar-atividades.yml`: execução automática da validação.
- `docs/`: documentação e roteiro de testes.

## As três áreas
O catálogo possui 97 atividades distintas:
- **Trabalho:** 35 atividades (inclui as compartilhadas com a área pessoal).
- **Vida pessoal:** 40 atividades (inclui as atividades marcadas como “Ambos”).
- **Pendências (variáveis):** 27 atividades.

As áreas são filtros independentes. A área “Geral” reúne todas as atividades. As atividades compartilhadas (“Ambos”) aparecem em Trabalho e Vida pessoal, portanto os totais dessas duas áreas não devem ser somados como se fossem categorias exclusivas.

## Ordem de carregamento
Os scripts usam JavaScript clássico com atributo `defer`, mantendo a ordem:
1. `tasks.js`
2. `storage.js`
3. `backup.js`
4. `analytics.js`
5. `sync.js` (opcional)
6. `dashboard.js`
7. `google-sync.js` (opcional)

Essa ordem mantém as declarações compartilhadas disponíveis para os módulos seguintes.

## Persistência, backup e sincronização
As marcações diárias, atividades puladas/adiadas, preferências, pausas e configurações de datas continuam usando as chaves históricas do `localStorage`, incluindo `atividades-jhon:AAAA-MM-DD`, `atividades-jhon:skipped:AAAA-MM-DD` e `atividades-jhon:preferences`. Não existe limpeza automática do armazenamento local.

O backup mantém `schema: atividades-jhon-backup` e `schemaVersion: 1`, preservando compatibilidade com arquivos anteriores. A exportação inclui tarefas, marcações, preferências e histórico disponível; a restauração valida estrutura e IDs antes de substituir marcações.

Supabase e Google Planilhas são opções de sincronização e só funcionam quando configuradas pelo usuário. O armazenamento local permanece ativo. O backup JSON manual continua recomendado antes de operações importantes.

## Segurança de dados
Não limpar os dados do navegador durante testes de regressão. Antes de qualquer teste de importação/restauração, exportar um backup. As alterações no catálogo e no código não devem apagar o histórico local.

## Versão
Versão atual: **V7.24**. Esta revisão corrige a validação automatizada, atualiza o cache dos arquivos publicados e mantém as três áreas e o card de atualização dos jogos.
