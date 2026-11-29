# Testes — Atividades do Jhon V7.24

## Verificações automatizadas
O workflow `.github/workflows/validar-atividades.yml` executa `node tests/validar-atividades.js` em push, pull request e execução manual.

- [ ] Cinco módulos JavaScript presentes e carregados na ordem correta.
- [ ] Versão V7.24 no meta, cabeçalho, rodapé, ajuda e metadados do backup.
- [ ] Cache-busting atualizado para CSS e JavaScript.
- [ ] Sintaxe de todos os módulos válida.
- [ ] 97 atividades cadastradas e IDs essenciais preservados.
- [ ] Contagens das áreas: Trabalho (35), Vida pessoal (40) e Pendências (variáveis) (27).
- [ ] As atividades compartilhadas (“Ambos”) aparecem tanto em Trabalho quanto em Vida pessoal.
- [ ] O card “Verificar atualizações dos jogos” abre o ChatGPT a partir da lista pessoal.
- [ ] Chaves históricas do armazenamento local preservadas.
- [ ] Validação do backup e compatibilidade com arquivos anteriores.
- [ ] Histórico, ranking, relatórios, streak e filtros preservados.

## Testes manuais de regressão
- [ ] Abrir a página no desktop e no celular.
- [ ] Conferir os contadores antes de entrar em uma área.
- [ ] Abrir Trabalho e confirmar a lista e os cards.
- [ ] Abrir Vida pessoal e confirmar a lista e o card de atualizações dos jogos.
- [ ] Abrir Pendências (variáveis) e confirmar as 27 atividades.
- [ ] Abrir Geral e confirmar que reúne as três áreas.
- [ ] Pesquisar, filtrar e limpar filtros.
- [ ] Marcar, desmarcar, pular e retomar atividades.
- [ ] Recarregar e confirmar a persistência das marcações.
- [ ] Exportar backup JSON antes de qualquer teste de restauração.
- [ ] Confirmar que o console não apresenta erros e que CSS/JS carregam com HTTP 200.
- [ ] Confirmar a versão publicada no GitHub Pages.

## Proteção dos dados
Não limpar o armazenamento local durante testes. Se necessário, exportar primeiro um backup JSON. A correção do código não deve apagar as atividades nem as marcações salvas no navegador.
