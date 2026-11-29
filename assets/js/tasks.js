/* V3.9 — catálogo imutável das atividades e contagens por área. */
const tasks = [
 {id:"whatsapp-focus",title:"Revisar o WhatsApp (Foco Total 08h-10h)",icon:"◷",area:"ADM",period:"Diário",priority:"Alta",attention:true,fixedPosition:8,desc:"Rotina matinal de foco no WhatsApp.",urgent:true,link:"https://web.whatsapp.com/",linkLabel:"↗ Abrir WhatsApp"},
 {id:"nota-fiscal",title:"Emitir Nota Fiscal",icon:"♧",area:"ADM",period:"Mensal",priority:"Crítica",critical:true,desc:"Dia 15: emitir as notas fiscais para evitar multas e atrasos no faturamento.",attention:true},
 {id:"status-social",title:"Colocar foto no Status do WhatsApp e Instagram (Deixar Nota)",icon:"◎",area:"Comercial",period:"Diário",priority:"Normal",desc:"Atualizar os stories e status com fotos de imóveis, anúncios ou comunicados relevantes e deixar uma nota explicativa.",link:"https://web.whatsapp.com/",linkLabel:"↗ Abrir WhatsApp"},
 {id:"pastas-entrada-saida",title:"Verificar pastas de entrada e saída",icon:"▱",area:"ADM",period:"Diário",priority:"Normal",desc:""},
 {id:"conversa-prestador",title:"Verificar conversa de prestador",icon:"⚒",area:"ADM",period:"Diário",priority:"Normal",desc:""},
 {id:"facebook-interessados",title:"Revisar mensagens do Facebook (Interessados)",icon:"f",area:"Comercial",period:"Diário",priority:"Normal",desc:"Verificar pessoas que mandaram mensagem nos anúncios.",link:"https://www.facebook.com/messages/",linkLabel:"↗ Abrir mensagens do Facebook"},
 {id:"avalyst",title:"Verificar o Avalyst",icon:"♧",area:"ADM",period:"Diário",priority:"Normal",desc:""},
 {id:"facebook-aluguel",title:"Revisar o Facebook (Anúncios de Aluguel)",icon:"f",area:"Comercial",period:"Diário",priority:"Normal",desc:"",link:"https://www.facebook.com/",linkLabel:"↗ Abrir Facebook"},
 {id:"retorno-lead",title:"Retornar contato com quem demonstrou interesse e ainda não respondeu",icon:"◷",area:"Comercial",period:"Diário",priority:"Alta",attention:true,urgent:true,desc:"Follow-up de atendimento para leads que esfriaram ou aguardam retorno."},
 {id:"revisao-whatsapp",title:"Revisão de WhatsApp",icon:"◷",area:"Comercial",period:"Diário",priority:"Alta",attention:true,urgent:true,desc:"",link:"https://web.whatsapp.com/",linkLabel:"↗ Abrir WhatsApp"},
 {id:"robo-whatsapp-leads",title:"Usar robô para enviar mensagens pelo WhatsApp",icon:"🤖",area:"Comercial",period:"Diário",priority:"Normal",desc:"Utilizar um robô para enviar mensagens automáticas a contatos comerciais cujos números não estão salvos na agenda, priorizando pessoas que solicitaram contato ou autorizaram o recebimento. Respeitar as regras do WhatsApp, evitar disparos não solicitados e atender imediatamente pedidos para não receber novas mensagens."},
 {id:"divulgar-facebook",title:"Divulgar anúncios no Facebook",icon:"f",area:"Comercial",period:"Diário",priority:"Normal",desc:"",link:"https://www.facebook.com/",linkLabel:"↗ Abrir Facebook"},
 {id:"post-facebook",title:"Postar no Facebook",icon:"f",area:"Comercial",period:"Diário",priority:"Normal",desc:"",link:"https://www.facebook.com/",linkLabel:"↗ Abrir Facebook"},
 {id:"rever-chave",title:"Rever chave",icon:"◷",area:"ADM",period:"Semanal",priority:"Alta",attention:true,urgent:true,desc:"Toda sexta-feira."},
 {id:"responder-facebook",title:"Responder mensagem do Facebook",icon:"f",area:"Comercial",period:"Diário",priority:"Normal",desc:"",link:"https://www.facebook.com/messages/",linkLabel:"↗ Abrir mensagens do Facebook"},
 {id:"cobranca-condominio",title:"Cobrança de inadimplência de condomínio",icon:"$",area:"ADM",period:"Diário",priority:"Normal",desc:""},
 {id:"chaves-mural",title:"Organizar chaves do mural (toda sexta)",icon:"⚿",area:"ADM",period:"Semanal",priority:"Normal",weekdays:[5],desc:"Aparece somente às sextas-feiras."},
 {id:"sinistros",title:"Verificar sinistros",icon:"♧",area:"ADM",period:"Diário",priority:"Normal",desc:"",link:"https://docs.google.com/spreadsheets/d/1Dk_zuamAKowE18BI5J8XbeUIllJikdT-MZl61-JGItg/edit?usp=sharing",linkLabel:"📊 Clique aqui para abrir a planilha"},
 {id:"inadimplencia-cobrancas",title:"Verificar inadimplência e cobranças",icon:"◷",area:"ADM",period:"Diário",priority:"Alta",attention:true,urgent:true,desc:""},
 {id:"emails",title:"Verificar e-mails",icon:"✉",area:"ADM",period:"Diário",priority:"Normal",desc:"",link:"https://mail.google.com/",linkLabel:"↗ Abrir Gmail"},
 {id:"planilha",title:"Rever planilha",icon:"▤",area:"ADM",period:"Semanal",priority:"Normal",desc:""},
 {id:"conversas-antigas",title:"Verificar conversas antigas",icon:"◴",area:"Comercial",period:"Diário",priority:"Normal",desc:""},
 {id:"anuncios-antigos",title:"Rever anúncios antigos",icon:"▤",area:"Comercial",period:"Semanal",priority:"Normal",desc:""},
 {id:"captacao-proprietarios",title:"Entrar em contato com proprietários e buscar novas captações",icon:"◷",area:"Comercial",period:"Diário",priority:"Alta",attention:true,urgent:true,desc:"Prospecção ativa e contato direto com proprietários para novos imóveis de locação."},
 {id:"whatsapp-pessoal",title:"Ver WhatsApp pessoal (Clientes de Locação e Vendas)",icon:"◷",area:"Comercial",period:"Diário",priority:"Alta",attention:true,urgent:true,desc:"Checar conversas e mensagens no WhatsApp pessoal onde há clientes de locação e vendas.",link:"https://web.whatsapp.com/",linkLabel:"↗ Abrir WhatsApp"},
 {id:"etiquetas-interessados",title:"Arrumar etiqueta de interessados",icon:"◇",area:"Comercial",period:"Diário",priority:"Normal",desc:"Organizar e aplicar as etiquetas corretas aos contatos interessados no WhatsApp."},
 {id:"imoveis-antigos",title:"Verificar imóveis antigos se ainda estão disponíveis",icon:"⌂",area:"Comercial",period:"Semanal",priority:"Normal",desc:"Revisar a disponibilidade dos imóveis antigos da carteira e atualizar as informações comerciais."},
 {id:"fotos-vilson",title:"Verificar fotos que o Vilson cadastrou se tem algum imóvel não cadastrado",icon:"▧",area:"ADM",period:"Diário",priority:"Normal",desc:"Auditar a pasta/acervo de fotos do Vilson para identificar e cadastrar novos imóveis pendentes."},
 {id:"etiquetas-whatsapp",title:"Verificar etiquetas do WhatsApp",icon:"◇",area:"Comercial",period:"Diário",priority:"Normal",desc:"Revisar contatos e leads categorizados por etiquetas coloridas para garantir que nenhum cliente fique sem retorno."},
 {id:"estudar-20-min",title:"Estudar 20 minutos — novidades de jogos e IA",icon:"🧠",area:"Estudos",period:"Diário",priority:"Crítica",critical:true,desc:"Reservar 20 minutos para ver o chat de atualização de jogos e novidades de inteligência artificial."},
 {id:"criar-peca-3d",title:"Criar peça 3D",icon:"🧩",area:"Trabalho pessoal",period:"Diário",priority:"Crítica",critical:true,desc:"Avançar no projeto de criação da peça 3D."},
 {id:"pendencia-whats",title:"Resolver pendências do WhatsApp",icon:"💬",area:"Trabalho pessoal",period:"Diário",priority:"Alta",attention:true,desc:"Revisar e resolver as pendências registradas no WhatsApp."},
 {id:"google-tarefa",title:"Revisar notas no Google Keep",icon:"📝",area:"Ambos",period:"Diário",priority:"Alta",desc:"Conferir, organizar e atualizar notas, ideias e lembretes registrados no Google Keep.",link:"https://keep.google.com/",linkLabel:"↗ Abrir Google Keep"},
 {id:"usar-codex",title:"Usar Codex",icon:"💻",area:"Trabalho pessoal",period:"Diário",priority:"Alta",desc:"Reservar um tempo para utilizar o Codex, desenvolver projetos, revisar código e avançar nas tarefas de programação.",link:"https://chatgpt.com/codex",linkLabel:"↗ Abrir Codex"},
 {id:"usar-opencode-trabalho",title:"Usar OpenCode — Trabalho",icon:"💻",area:"ADM",period:"Diário",priority:"Normal",desc:"Usar o OpenCode para desenvolver, revisar código e automatizar tarefas e processos relacionados ao trabalho na Delta Imóveis.",link:"https://opencode.ai/",linkLabel:"↗ Abrir OpenCode"},
 {id:"usar-opencode-pessoal",title:"Usar OpenCode — Pessoal",icon:"🤖",area:"IA e DroidManiacos",period:"Diário",priority:"Normal",desc:"Usar o OpenCode nos projetos pessoais, experiências com inteligência artificial, programação e desenvolvimento dos meus sistemas.",link:"https://opencode.ai/",linkLabel:"↗ Abrir OpenCode"},
 {id:"explorar-ias",title:"Explorar novas IAs",icon:"🤖",area:"IA e DroidManiacos",period:"Diário",priority:"Crítica",critical:true,desc:"Projetos: sistema Biobel (perfil corretor); análise de WhatsApp (perfil corretor); sistema Delta para o canal Mente Aberto.",link:"https://chatgpt.com/",linkLabel:"↗ Abrir ChatGPT"},
 {id:"rever-projetos-google-studio",title:"Rever projetos de IA no Google AI Studio",icon:"🛠️",area:"IA e DroidManiacos",period:"Diário",priority:"Crítica",critical:true,desc:"Revisar os projetos do Sistema Biobel e do sistema de leitura de WhatsApp.",link:"https://aistudio.google.com/",linkLabel:"↗ Abrir Google AI Studio"},
 {id:"gravar-tiktok",title:"Gravar TikTok",icon:"🎬",area:"IA e DroidManiacos",period:"Diário",priority:"Baixa",desc:"Gravar conteúdo para o TikTok.",link:"https://www.tiktok.com/",linkLabel:"↗ Abrir TikTok"},
 {id:"gravar-youtube",title:"Gravar vídeo para o canal do YouTube",icon:"📹",area:"IA e DroidManiacos",period:"Diário",priority:"Baixa",desc:"Preparar e gravar conteúdo para o canal DroidManiacos.",link:"https://studio.youtube.com/",linkLabel:"↗ Abrir YouTube Studio"},
 {id:"tomar-vitaminas",title:"Tomar vitaminas e suplementos",icon:"💊",area:"Ambos",period:"Diário",priority:"Crítica",critical:true,fixedPosition:4,desc:"Marque cada item separadamente conforme sua rotina e orientação profissional. 📱 Pode marcar o checklist pelo celular.",subtasks:[{id:"creatina",label:"Creatina"},{id:"nac",label:"NAC — pela manhã"},{id:"colageno",label:"Colágeno"},{id:"vitamina-d",label:"Vitamina D"},{id:"ashwagandha-moringa-maca",label:"Ashwagandha + Moringa + maca negra"}]},
 {id:"treino-academia",title:"Treino do dia — academia às 18h10",icon:"🏋️",area:"Favoritos pessoais",period:"Diário",priority:"Alta",attention:true,desc:"Realizar o treino planejado do dia."},
 {id:"higiene-sono",title:"Higiene do sono e placa de bruxismo",icon:"🌙",area:"Favoritos pessoais",period:"Diário",priority:"Média",desc:"Fazer a rotina de higiene do sono e usar a placa conforme orientação recebida."},
 {id:"organizacao-financeira",title:"Organização financeira",icon:"💰",area:"Favoritos pessoais",period:"Diário",priority:"Alta",desc:"Conferir despesas, receitas e pendências financeiras."},
 {id:"postar-status-pessoal",title:"Postar fotos nos status",icon:"📱",area:"Ambos",period:"Diário",priority:"Crítica",critical:true,desc:"Publicar fotos ou atualizações nos status das redes sociais. 📱 Pode fazer pelo celular.",link:"https://web.whatsapp.com/",linkLabel:"↗ Abrir WhatsApp"},
 {id:"rever-redes",title:"Rever redes sociais (@, 4 etc.)",icon:"🔔",area:"Redes sociais",period:"Diário",priority:"Média",desc:"Conferir notificações e interações nas redes sociais. 📱 Pode fazer pelo celular.",link:"https://www.instagram.com/",linkLabel:"↗ Abrir Instagram"},
 {id:"videos-inscricao-youtube",title:"Ver vídeos de inscrição do YouTube",icon:"▶️",area:"Ambos",period:"Diário",priority:"Crítica",critical:true,desc:"Assistir aos vídeos de inscrição do YouTube que estão na lista. 📱 Pode assistir pelo celular.",link:"https://www.youtube.com/",linkLabel:"↗ Abrir YouTube"},
 {id:"sessao-gamer",title:"Sessão gamer — Xbox (Palworld ou ARK)",icon:"🎮",area:"Lazer",period:"Diário",priority:"Média",desc:"Reservar um tempo de lazer para jogar Palworld ou ARK no Xbox."},
 {id:"olhar-steam",title:"Olhar Steam",icon:"🎮",area:"Lazer",period:"Diário",priority:"Alta",desc:"Conferir novidades, biblioteca e atualizações na Steam. 📱 Pode fazer pelo celular.",link:"https://store.steampowered.com/",linkLabel:"↗ Abrir Steam"},
 {id:"ver-shopee",title:"Ver Shopee",icon:"🛍️",area:"Atividades secundárias",period:"Diário",priority:"Alta",desc:"Conferir a Shopee e os itens de interesse. 📱 Pode fazer pelo celular.",link:"https://shopee.com.br/",linkLabel:"↗ Abrir Shopee"},
 {id:"rever-gpts",title:"Rever GPTs do ChatGPT",icon:"✨",area:"Atividades secundárias",period:"Diário",priority:"Média",desc:"Revisar os GPTs salvos e possíveis melhorias. 📱 Pode fazer pelo celular.",link:"https://chatgpt.com/gpts",linkLabel:"↗ Abrir meus GPTs"},
 {id:"deixar-seguir-auto",title:"Revisar tarefa de deixar de seguir automaticamente",icon:"👥",area:"Atividades secundárias",period:"Diário",priority:"Baixa",desc:"Conferir a rotina de deixar de seguir contas automaticamente."},
 {id:"manutencao-moto",title:"Manutenção da moto",icon:"🏍️",area:"Outros",period:"Semanal",priority:"Baixa",desc:"Conferir necessidades de manutenção da moto."},
 {id:"tomar-creatina-20h",title:"Tomar creatina — 20h",icon:"💊",area:"Saúde",period:"Noturno",priority:"Alta",attention:true,desc:"Lembrete noturno conforme a rotina pessoal informada."},
 {id:"projetos-pessoais",title:"Projetos",icon:"🚀",area:"Ambos",period:"Diário",priority:"Alta",desc:"Acesse e acompanhe seus projetos. 📱 Pelo celular, você pode revisar, planejar e marcar o checklist; tarefas que exigem computador podem ficar para quando estiver no PC.",subtaskTitle:"Meus projetos",subtasks:[
 {id:"delta-prompts",label:"Delta Prompts",link:"https://jhoncorretor2025-blip.github.io/delta-prompts/"},
 {id:"minha-saude-ia",label:"Minha Saúde IA",link:"https://jhoncorretor2025-blip.github.io/minha-saude-ia/"},
 {id:"ativflow",label:"AtivFlow",link:"https://ativ-flow-xi.vercel.app/"},
 {id:"canivete",label:"Canivete",link:"https://jhoncorretor2025-blip.github.io/delta-prompts/canivete.html"},
 {id:"editor-video",label:"Editor de Vídeo",link:"https://jhoncorretor2025-blip.github.io/delta-prompts/edicao-videos.html"},
 {id:"filmes",label:"Filmes",link:"https://jhoncorretor2025-blip.github.io/filmes/"},
 {id:"clonar-voz",label:"Clonar voz",link:"https://jhoncorretor2025-blip.github.io/delta-prompts/canivete/clonagem-de-voz-master.html"}
]},
 {id:"pend-organizar-armazenamento",title:"Copiar fotos para o HD externo e liberar espaço no PC",icon:"💽",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Fazer uma cópia de segurança das fotos no HD externo e remover arquivos ou programas desnecessários do computador para liberar espaço."},
 {id:"pend-segunda-conta-celular",title:"Entrar na minha segunda conta do celular",icon:"📲",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Fazer login e acessar minha segunda conta no celular."},
 {id:"pend-rever-hds-externos",title:"Rever meus HDs externos",icon:"💽",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Conferir o conteúdo e a organização dos meus HDs externos."},
 {id:"pend-melhores-projetos-github",title:"Estudar os melhores projetos do GitHub",icon:"💻",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Pesquisar e analisar projetos interessantes no GitHub para aprender e encontrar ideias."},
 {id:"pend-contas-bancarias",title:"Arrumar minhas contas bancárias (Caixa e Inter)",icon:"💳",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Organizar e revisar minhas contas bancárias da Caixa Econômica Federal e do Inter."},
 {id:"pend-celular-novo",title:"Configurar os aplicativos do meu celular novo",icon:"📱",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Instalar, configurar e organizar os aplicativos no celular novo."},
 {id:"pend-fotos-celular",title:"Pegar minhas fotos antigas do celular antigo",icon:"📸",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Recuperar e organizar as fotos antigas."},
 {id:"pend-editar-videos-chatgpt",title:"Estudar como editar vídeos utilizando o ChatGPT",icon:"🎬",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Aprender o fluxo de edição de vídeos com ChatGPT."},
 {id:"pend-pasta-segura",title:"Pesquisar mais sobre a Pasta Segura do Android",icon:"🔐",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Entender recursos e configurações da Pasta Segura."},
 {id:"pend-notebooklm-prompts",title:"Organizar vídeos de referência no NotebookLM e catálogo de prompts",icon:"📚",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Importar vídeos de referência, extrair conhecimentos das IAs e organizar no catálogo de prompts."},
 {id:"pend-video-viral",title:"Analisar vídeo viral e recriar conteúdo",icon:"🎥",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Baixar um vídeo de referência, solicitar tradução e análise ao Jaiminho/Jamile e criar uma versão original."},
 {id:"pend-app-leitura-filmes",title:"Criar aplicativo de leitura de filmes e séries",icon:"📱",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Desenvolver aplicativo para leitura de filmes e séries."},
 {id:"pend-app-sono",title:"Criar aplicativo para monitorar o sono",icon:"😴",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Planejar e desenvolver aplicativo de monitoramento do sono."},
 {id:"pend-sistema-clinica",title:"Criar um sistema para clínica",icon:"🧠",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Planejar e desenvolver sistema para clínica."},
 {id:"pend-biobel",title:"Recuperar o sistema da Biobel no Google",icon:"🛍️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Recuperar o projeto e restaurar funcionalidades com auxílio do ChatGPT."},
 {id:"pend-divulga-aqui",title:"Reativar o projeto Divulga Aqui",icon:"📢",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Retomar e desenvolver o projeto Divulga Aqui."},
 {id:"pend-novos-projetos",title:"Organizar e desenvolver novos projetos pessoais",icon:"📈",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Organizar ideias e avançar em novos projetos."},
 {id:"pend-videos-politica",title:"Começar a produzir vídeos sobre política",icon:"🎥",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Planejar pautas e começar a produzir vídeos sobre política."},
 {id:"pend-estudar-candidatura",title:"Estudar e me preparar para uma possível candidatura",icon:"🗳️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Estudar para uma possível candidatura a vereador e futuramente deputado estadual."},
 {id:"pend-mentalismo",title:"Estudar sobre mentalismo e coisas ocultas",icon:"🕵️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Pesquisar e estudar o tema com senso crítico."},
 {id:"pend-treino-carro",title:"Treinar andar no banco de trás e no banco da frente do carro",icon:"🚗",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Praticar gradualmente e registrar sensações e evolução."},
 {id:"pend-coracao-papel",title:"Fazer um coração de papel",icon:"💌",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Separar materiais e fazer um coração de papel."},
 {id:"pend-advogada",title:"Falar com a advogada",icon:"⚖️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Entrar em contato com a advogada."},
 {id:"pend-agua-poco",title:"Verificar a situação da água do poço e da caixa-d'água",icon:"💧",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Verificar a situação do poço e da caixa-d'água."},
 {id:"pend-coisas-diferentes",title:"Fazer coisas diferentes, aprender e experimentar",icon:"❤️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Reservar espaço para experiências novas e tirar ideias do papel."},
 {id:"personal-estudar-gemini",title:"Estudar as habilidades do Gemini",icon:"✨",area:"Estudos",period:"Diário",priority:"Normal",desc:"Explorar e aprender as habilidades e recursos do Gemini. 📱 Pode estudar pelo celular."},
 {id:"personal-funcoes-celular",title:"Estudar as funções do meu celular novo",icon:"📱",area:"Estudos",period:"Diário",priority:"Normal",desc:"Conhecer melhor os recursos, funções e configurações do celular novo."},
 {id:"personal-dinheiro-imovel-condominio",title:"Conferir o dinheiro do imóvel/condomínio",icon:"💰",area:"Favoritos pessoais",period:"Diário",priority:"Normal",desc:"Verificar os valores e a situação do dinheiro relacionado ao imóvel/condomínio."},
 {id:"personal-arrumar-biobel",title:"Arrumar o sistema da Biobel",icon:"🛠️",area:"IA e DroidManiacos",period:"Diário",priority:"Normal",desc:"Revisar, corrigir e organizar o sistema da Biobel."},
 {id:"personal-notebooklm-biobel",title:"Criar um NotebookLM e vincular as planilhas da Biobel",icon:"📚",area:"IA e DroidManiacos",period:"Diário",priority:"Normal",desc:"Criar um notebook no NotebookLM e organizar nele todas as planilhas da Biobel."},
 {id:"personal-lado-humano-mulher",title:"Estudar mais sobre o lado humano da mulher",icon:"🧠",area:"Estudos",period:"Diário",priority:"Normal",desc:"Estudar aspectos humanos, emocionais e comportamentais das mulheres."},
 {id:"personal-canal-ia-politica",title:"Criar um canal de IA sobre política",icon:"📢",area:"IA e DroidManiacos",period:"Diário",priority:"Normal",desc:"Planejar e desenvolver um canal de conteúdo sobre política com apoio de inteligência artificial."},
 {id:"pend-comunicacao-hipnose-vendas",title:"Estudar comunicação, hipnose e técnicas de influência em vendas",icon:"🗣️",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Aprofundar os estudos sobre comunicação, hipnose e técnicas de influência aplicadas às vendas."},
 {id:"pend-criar-testar-jogos",title:"Criar e testar novos jogos com prompts do AutoPrompt",icon:"🎮",area:"Pendências (variáveis)",period:"Variável",priority:"Normal",desc:"Explorar os prompts de criação de jogos que tenho no AutoPrompt, criar protótipos de novos jogos, testar ideias e melhorar os projetos. A Minhoquinha foi o primeiro; quero experimentar outros estilos e mecânicas."},

 {id:"personal-atualizacoes-jogos",title:"Verificar atualizações dos jogos",icon:"🎮",area:"Lazer",period:"Semanal",priority:"Normal",desc:"Consultar no ChatGPT as novidades, atualizações, versões, correções e anúncios dos jogos que acompanho: Palworld, ARK, Minecraft e Terraria.",link:"https://chatgpt.com/?q=Pesquise%20na%20web%20as%20atualiza%C3%A7%C3%B5es%20mais%20recentes%20dos%20jogos%20que%20acompanho%20e%20monte%20um%20resumo%20organizado%20por%20jogo.%20Jogos%3A%20Palworld%20(Xbox%20Series%20S)%2C%20ARK%3A%20Survival%20Evolved%20e%20ARK%3A%20Survival%20Ascended%20(Xbox%20Series%20S)%2C%20Minecraft%20(PC)%20e%20Terraria%20(PC).%20Para%20cada%20jogo%2C%20informe%20novidades%20e%20atualiza%C3%A7%C3%B5es%20lan%C3%A7adas%20recentemente%2C%20n%C3%BAmero%20da%20vers%C3%A3o%20e%20data%2C%20conte%C3%BAdo%20novo%2C%20corre%C3%A7%C3%B5es%20importantes%20e%20o%20que%20est%C3%A1%20anunciado%20para%20os%20pr%C3%B3ximos%20meses.%20Separe%20claramente%20o%20que%20j%C3%A1%20foi%20lan%C3%A7ado%2C%20o%20que%20foi%20oficialmente%20anunciado%20e%20o%20que%20%C3%A9%20apenas%20rumor.%20Priorize%20fontes%20oficiais%20e%20inclua%20links.%20Considere%20a%20data%20de%20hoje%20e%20destaque%20quando%20n%C3%A3o%20houver%20novidades%20relevantes.",linkLabel:"🔎 Ver atualizações dos jogos no ChatGPT"},
];
function updateActivityCounts(){
 const workAreas=["ADM","Comercial","Ambos"];
 const work=tasks.filter(t=>workAreas.includes(t.area)).length;
 const pendingArea="Pendências (variáveis)";
 const personal=tasks.filter(t=>t.area==="Ambos"||(!workAreas.includes(t.area)&&t.area!==pendingArea)).length;
 const counts=new Map();
 tasks.forEach(t=>counts.set(t.area,(counts.get(t.area)||0)+1));
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=String(value)};
 set("generalCount",tasks.length);set("workCount",work);set("personalCount",personal);
 set("pendingAreaCount",counts.get("Pendências (variáveis)")||0);
 const area=document.getElementById("areaFilter");
 if(area)Array.from(area.options).forEach(option=>{
  if(option.value==="all")option.textContent="Todas as áreas ("+tasks.length+")";
  else if(counts.has(option.value)){
   const label=option.textContent.replace(/\s*\(\d+\)$/, "");
   option.textContent=label+" ("+counts.get(option.value)+")";
  }
 });
}
