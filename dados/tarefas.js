window.TAREFAS = {
  "explicacao": "Para lançar uma tarefa, copie um item da lista, troque o id (T2, T3...) e preencha os campos. Datas no formato AAAA-MM-DD. Status: lancada, em_andamento, entregue, refazer, avaliada ou transferida (com transferida_para: quem termina a tarefa). Os campos urgente, prioridade (maxima, alta ou normal), prazo_hora (HH:MM), objetivo, contexto, tempo, depende_de (ids de outras tarefas), identificadores (nome, onde e como), passos, issues_detalhe, casos_teste, campos_entrega, entregavel, pronto_quando, cuidados e estudar (titulo, link e porque: o que estudar antes) são opcionais: use para detalhar o que precisa ser feito. Na avaliação, cada critério vai de 1 a 5; deixe null o que ainda não foi avaliado. Nunca coloque dado pessoal de assistido nem chave: este arquivo é público.",
  "criterios": {
    "qualidade": "Qualidade da entrega",
    "testes": "Testes",
    "prazo": "Prazo",
    "comunicacao": "Comunicação",
    "autonomia": "Autonomia"
  },
  "tarefas": [
    {
      "id": "T1",
      "titulo": "Ler e explicar 3 issues de IA",
      "fase": "m0",
      "descricao": "Ler três problemas reais de IA da Maria e explicar cada um: o problema, onde fica no código, como você mexeria e como saberia que resolveu. Não precisa corrigir nada.",
      "objetivo": "Conhecer o código da Maria por três problemas reais de IA, cada um de um tipo: a pergunta que a IA escreve para a pessoa (#414), o relato que a IA não consegue encaixar em nenhum fluxo (#299) e a resposta da IA que ninguém confere (#212). A meta é entender e saber explicar. A correção fica para as próximas tarefas.",
      "tempo": "Cerca de 6 horas, ao longo da semana",
      "issues_maria": [
        414,
        299,
        212
      ],
      "passos": [
        "Prepare o ambiente: clone o repositório da Maria, rode `uv sync` e depois `uv run pytest tests/orquestrador`. Os testes devem passar. Se travar aqui, avise a Nicole: resolver o ambiente faz parte da tarefa.",
        "Leia o README do repositório, o CLAUDE.md da pasta src/maria/ia e, no docs/contrato-tykhe.md, a parte do orquestrador (POST /atendimentos/orquestrador). Juntos, eles mostram o caminho de um relato até o fluxo certo.",
        "Faça uma issue por vez, na ordem #414, #299 e #212. Leia a issue inteira, abra os arquivos de \"Onde olhar\" e responda às perguntas-guia num rascunho, ou direto nos campos da seção \"Entrega\".",
        "Escreva a explicação de cada issue no campo dela, na seção \"Entrega\" deste cartão. Fica salvo enquanto você escreve.",
        "Releia como se fosse alguém da equipe que não programa: daria para entender? Corte o que for enfeite.",
        "Entregue pela seção \"Entrega\" deste cartão: marque os passos, preencha os campos e clique em \"📬 Enviar entrega\". A issue abre já preenchida; é só confirmar."
      ],
      "issues_detalhe": [
        {
          "numero": 414,
          "titulo": "A pergunta de desambiguação sai confusa",
          "resumo": "Quando o relato serve para mais de um caminho, a IA escreve uma pergunta para a pessoa escolher. Em 5 testes, só 1 pergunta ficou clara, e as piores vieram dos relatos escritos de jeito informal.",
          "olhar": [
            "src/maria/ia/desambiguar.py: o texto de instrução (sistema) e o formato da resposta pedida à IA.",
            "src/maria/orquestrador/graph.py: em que momento a desambiguação é chamada."
          ],
          "perguntas": [
            "Em que momento da conversa essa pergunta aparece para a pessoa?",
            "Por que a mesma instrução gera perguntas tão diferentes nas 5 chamadas da tabela da issue?",
            "Das soluções propostas na issue, qual você testaria primeiro? Como mediria se melhorou?"
          ]
        },
        {
          "numero": 299,
          "titulo": "Relato vago vai direto para \"outros\"",
          "resumo": "Quem escreve só \"preciso de ajuda\" é mandado para \"outros\" e cai no atendimento humano, sem a Maria perguntar mais nada. A issue pede uma decisão: manter assim ou perguntar antes.",
          "olhar": [
            "src/maria/api/orquestrador.py: o ramo \"fluxo não identificado\" (comentário #225).",
            "src/maria/orquestrador/graph.py: quando a desambiguação roda e quando não roda."
          ],
          "perguntas": [
            "O que acontece hoje, passo a passo, com o relato \"preciso de ajuda\"?",
            "Para quem está do outro lado, qual o risco de cada opção: manter ou perguntar antes?",
            "Que dado você pediria antes de decidir?"
          ]
        },
        {
          "numero": 212,
          "titulo": "A resposta da IA não é conferida",
          "resumo": "O código pede à IA uma resposta num formato fechado, por exemplo um parentesco de uma lista, mas não confere o que volta. Um valor inventado pelo modelo passaria adiante.",
          "olhar": [
            "src/maria/ia/_estruturado.py: o comentário do topo explica por que a conferência ficou de fora de propósito.",
            "src/maria/ia/classificar.py: uma função que confia na resposta da IA.",
            "src/maria/ia/classificar_necessidades.py: a função _validar, que já confere. Compare as duas."
          ],
          "perguntas": [
            "O que pode chegar à Tykhe se o modelo inventar um valor?",
            "Por que a migração para Python manteve o defeito de propósito? (Procure \"régua\" no MIGRACAO.md.)",
            "Como você faria a conferência, e que teste provaria que funciona?"
          ]
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\" deste cartão, um por issue, com os 4 itens: 1) o problema, em 2 ou 3 frases, como se explicasse para alguém da equipe que não programa; 2) onde no código: os arquivos e as funções; 3) como você mexeria, em poucas linhas, sem escrever o código; 4) como saberia que resolveu: o teste ou a medida. No fim, uma dúvida que ficou. Depois, clique em \"Enviar entrega\".",
      "pronto_quando": [
        "As 3 issues explicadas, cada uma com os 4 itens.",
        "Cada \"Onde no código\" cita arquivos e funções que existem hoje na develop.",
        "Cada \"Como saberia que resolveu\" tem um teste ou uma medida concreta, e não só \"testar\".",
        "Entregue pela seção \"Entrega\" até o prazo."
      ],
      "cuidados": [
        "Não rode os testes da pasta tests/integracao: eles chamam a IA paga (Bedrock). Os outros testes usam uma IA simulada e não custam nada.",
        "Nesta tarefa não precisa mexer no código, abrir PR nem comentar nas issues da Maria: a entrega é só a explicação.",
        "O repositório do guia é público: na entrega, use só exemplos inventados, nunca dado de assistido nem chave."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-09",
      "prazo": "2026-11-16",
      "status": "entregue",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "campos_entrega": [
        {
          "id": "i414",
          "rotulo": "#414: o problema, onde no código, como mexeria e como saberia que resolveu"
        },
        {
          "id": "i299",
          "rotulo": "#299: o problema, onde no código, como mexeria e como saberia que resolveu"
        },
        {
          "id": "i212",
          "rotulo": "#212: o problema, onde no código, como mexeria e como saberia que resolveu"
        },
        {
          "id": "duvida",
          "rotulo": "Uma dúvida que ficou"
        }
      ],
      "atualizada_em": "2026-11-24",
      "atualizacao": "Encerrada pela Nicole em 24/11."
    },
    {
      "id": "T2",
      "titulo": "Tykhe 1/7: preparar o acesso, o release e a cópia do fluxo",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Deixar tudo pronto para as tarefas T3 a T8: o acesso ao construtor de fluxos da Tykhe, o endereço e a chave do release da Maria e uma cópia do fluxo do orquestrador só para testar.",
      "objetivo": "Ter um lugar seguro para testar o multi-fluxo sem mexer no que a equipe e as pessoas usam: uma cópia do fluxo, ligada só ao release.",
      "contexto": "O multi-fluxo é a Maria atender a pessoa que conta mais de um problema na mesma mensagem. Ele existe só no release, o ambiente de teste; na produção, nada muda. Desde 11/11, no release, a Maria reconhece a pessoa pelo idUsuario que a Tykhe manda e não pergunta mais o CPF no começo. Os assuntos em aberto (a lista e os botões do fim de cada assunto) entram no release quando o PR #455 for mergeado: o passo 4 confere.",
      "tempo": "Cerca de 1 hora. Faça primeiro: as outras dependem desta.",
      "issues_maria": [
        451,
        450
      ],
      "depende_de": [],
      "identificadores": [
        {
          "nome": "release",
          "onde": "O endereço da Maria para teste",
          "como": "A Nicole passa o endereço e a chave. Todas as chamadas destas tarefas vão para ele, nunca para a produção."
        },
        {
          "nome": "Authorization: Bearer <chave>",
          "onde": "O cabeçalho de todo nó de API que chama a Maria",
          "como": "A chave do release. Fica só na configuração do nó da Tykhe; nunca em print, entrega ou arquivo."
        },
        {
          "nome": "GET /docs",
          "onde": "A página de documentação da Maria, no endereço do release",
          "como": "Mostra os campos de cada rota. Serve para conferir a versão."
        },
        {
          "nome": "idUsuario",
          "onde": "No /docs, no corpo de POST /atendimentos/orquestrador",
          "como": "Já está no release desde 11/11. A Tykhe manda na 1ª chamada (T3)."
        },
        {
          "nome": "TESTE MULTIFLUXO",
          "onde": "O começo do nome da cópia do fluxo na Tykhe",
          "como": "Assim todo mundo sabe que é a cópia de teste, e não o fluxo da equipe."
        },
        {
          "nome": "POST /atendimentos/assuntos-em-aberto",
          "onde": "No /docs do release, na lista de rotas",
          "como": "Se a rota aparece, os assuntos em aberto (T5 a T7) já estão no release."
        }
      ],
      "passos": [
        "Confira se você tem acesso ao construtor de fluxos da Tykhe. Sem acesso, peça à Nicole agora: sem ele, nenhuma outra tarefa anda.",
        "Peça à Nicole o endereço do release da Maria e a chave da API do release. Guarde a chave só na configuração do nó de API da Tykhe.",
        "Na Tykhe, duplique o fluxo do orquestrador e dê à cópia um nome que comece por TESTE MULTIFLUXO. Aponte todos os nós de API da cópia para o endereço do release.",
        "Abra o endereço do release com /docs no fim. Confira duas coisas: o corpo de POST /atendimentos/orquestrador tem o campo idUsuario (já deve ter), e existe a rota POST /atendimentos/assuntos-em-aberto. Se a rota não aparecer, avise a Nicole: a T5 a T7 dependem dela, e você pode adiantar a T3 e a T4 enquanto isso.",
        "Pela cópia, mande o relato inventado \"o plano negou a minha cirurgia\" e confira que a Maria responde. Anote o chatId.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "o plano negou a minha cirurgia",
          "esperado": "A Maria responde com a 1ª pergunta do fluxo do plano de saúde (\"O atendimento é para você?\"), sem \"Pode ser assim?\"."
        }
      ],
      "campos_entrega": [
        {
          "id": "fluxo",
          "rotulo": "Nome da cópia do fluxo na Tykhe"
        },
        {
          "id": "versao",
          "rotulo": "A rota POST /atendimentos/assuntos-em-aberto aparece no /docs do release? (sim ou não)"
        },
        {
          "id": "chamada",
          "rotulo": "chatId da chamada de teste e o que a Maria respondeu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\": o nome da cópia, se a rota dos assuntos em aberto aparece no /docs do release, o chatId do teste e o que ficou faltando.",
      "pronto_quando": [
        "Você tem acesso ao construtor da Tykhe.",
        "A cópia TESTE MULTIFLUXO existe, com todos os nós de API apontando para o release.",
        "O /docs do release foi conferido (idUsuario e a rota dos assuntos em aberto).",
        "Uma chamada de teste pela cópia foi respondida, com o chatId anotado."
      ],
      "cuidados": [
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11."
    },
    {
      "id": "T3",
      "titulo": "Tykhe 2/7: mandar o idUsuario na 1ª chamada",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Incluir o id da pessoa na Tykhe no corpo da 1ª chamada ao orquestrador. É ele que faz a Maria guardar os assuntos para quando a pessoa voltar.",
      "objetivo": "Sem o idUsuario, a conversa funciona, mas nada fica guardado: quando a pessoa volta outro dia, a Maria não sabe que ela tinha um assunto pendente.",
      "contexto": "O idUsuario é o identificador da pessoa no sistema da Tykhe, o mesmo em todas as conversas dela. O chatId muda a cada conversa; o idUsuario não. Ele vai só na 1ª chamada, junto com chatId e mensagem. Nas respostas seguintes não precisa mandar de novo, e mandar outro não troca o da conversa. Pode ser texto ou número, com até 200 caracteres. Nunca use o CPF nem o telefone como idUsuario: são dados pessoais.",
      "tempo": "Cerca de 1 hora",
      "issues_maria": [
        450,
        451
      ],
      "depende_de": [
        "T2"
      ],
      "identificadores": [
        {
          "nome": "idUsuario",
          "onde": "Corpo da 1ª chamada a POST /atendimentos/orquestrador",
          "como": "Campo novo. Valor: o id da pessoa na Tykhe. Só no release."
        },
        {
          "nome": "chatId",
          "onde": "Corpo de todas as chamadas",
          "como": "O id da conversa. Muda a cada conversa."
        },
        {
          "nome": "mensagem",
          "onde": "Corpo da 1ª chamada",
          "como": "O relato da pessoa. É a chamada que leva o idUsuario."
        },
        {
          "nome": "resposta",
          "onde": "Corpo das chamadas seguintes ({ chatId, resposta })",
          "como": "Não leva idUsuario. Esses nós ficam como estão."
        }
      ],
      "passos": [
        "Pergunte ao Ícaro qual variável da Tykhe guarda o id da pessoa e se ele é o mesmo em todas as conversas dela. Se for o telefone ou o CPF, pare e avise a Nicole: esse não pode ser usado.",
        "Na cópia do fluxo, abra o nó de API da 1ª chamada a POST /atendimentos/orquestrador e acrescente ao corpo o campo idUsuario com essa variável. O corpo fica assim: {\"chatId\": \"…\", \"mensagem\": \"…\", \"idUsuario\": \"…\"}.",
        "Não mexa nos nós que mandam { chatId, resposta }: eles continuam iguais.",
        "Rode os dois casos abaixo e anote o chatId de cada um. A Nicole confere no release se o assunto ficou guardado.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "meu filho foi preso e eu queria saber como está o meu processo de pensão (com o idUsuario teste-marcelle-1)",
          "esperado": "Sem pergunta de CPF no começo. Aparece \"Pode ser assim?\". O assunto do processo fica guardado para esse idUsuario."
        },
        {
          "relato": "o mesmo relato, sem o idUsuario",
          "esperado": "A conversa segue igual, mas nada fica guardado."
        }
      ],
      "campos_entrega": [
        {
          "id": "variavel",
          "rotulo": "Nome da variável da Tykhe usada como idUsuario (só o nome, nunca o valor de uma pessoa real)"
        },
        {
          "id": "caso1",
          "rotulo": "Caso 1 (com idUsuario): chatId e o que aconteceu"
        },
        {
          "id": "caso2",
          "rotulo": "Caso 2 (sem idUsuario): chatId e o que aconteceu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\": o nome da variável, o chatId e o resultado dos dois casos e o que ficou faltando.",
      "pronto_quando": [
        "A 1ª chamada ao orquestrador leva o idUsuario.",
        "As chamadas { chatId, resposta } não mudaram.",
        "Os dois casos rodados, com o chatId anotado.",
        "O idUsuario não é CPF nem telefone."
      ],
      "cuidados": [
        "O idUsuario é dado da pessoa: não aparece em log, print, entrega nem arquivo. Para teste, use só ids inventados.",
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T4",
      "titulo": "Tykhe 3/7: botões na ordem dos assuntos (\"Pode ser assim?\")",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Mostrar com os botões Sim e Não a pergunta da ordem dos assuntos e tratar a pergunta \"Qual você quer resolver primeiro?\".",
      "objetivo": "Quando a pessoa conta mais de um problema, ela precisa conseguir aceitar ou trocar a ordem com um toque, sem digitar.",
      "contexto": "Quando o relato tem dois assuntos ou mais, antes de abrir qualquer fluxo a Maria propõe a ordem: \"Entendi. Você falou de duas coisas: … Vou começar pela … Pode ser assim?\". A pergunta chega no mesmo formato da desambiguação de hoje, sem flowId, e a resposta volta para a mesma rota. A ordem padrão é violência doméstica, pessoa presa, saúde (com o plano de saúde) e depois o resto (mudou em 13/11: antes, a saúde vinha primeiro). Com Não e três assuntos ou mais, a Maria pergunta qual vem primeiro. Com Não e dois assuntos, ela troca a ordem. Atualizado em 12/11, depois da sua entrega: o nó de sim/não da Tykhe não aceita texto livre, então a pessoa usa só os botões no \"Pode ser assim?\". Mudou em 13/11 (PR #485 da Maria): \"Qual você quer resolver primeiro?\" passa a vir com botões numerados (tipoResposta \"opcoes\", por exemplo \"1. A situação que você contou\") e a legenda \"Responda com o número da opção.\". A pessoa toca no botão ou digita o número. Vale no release depois que o PR #485 chegar lá (a Nicole avisa).",
      "tempo": "Cerca de 2 horas",
      "issues_maria": [
        435,
        451
      ],
      "depende_de": [
        "T2"
      ],
      "identificadores": [
        {
          "nome": "status: \"em_andamento\", sem flowId",
          "onde": "Resposta de POST /atendimentos/orquestrador",
          "como": "É uma pergunta do orquestrador, e não de um fluxo. A resposta da pessoa volta para a mesma rota, com o mesmo chatId."
        },
        {
          "nome": "tipoResposta: \"sim_nao\" e opcoes: [\"Sim\", \"Não\"]",
          "onde": "Na mesma resposta",
          "como": "É a pergunta da ordem: mostrar os dois botões."
        },
        {
          "nome": "_links.responder.href: \"/atendimentos/orquestrador\"",
          "onde": "Na mesma resposta",
          "como": "Para onde mandar o que a pessoa escolher."
        },
        {
          "nome": "\"true\" e \"false\"",
          "onde": "Campo resposta da chamada seguinte",
          "como": "Sim vira \"true\"; Não vira \"false\"."
        },
        {
          "nome": "tipoResposta: \"opcoes\", sem flowId (13/11)",
          "onde": "Resposta com \"Qual você quer resolver primeiro?\"",
          "como": "Mostrar o texto inteiro e um botão para cada item de opcoes, que já vem numerado (\"1. A situação que você contou\", \"2. A pessoa presa\"…). Mandar o texto do botão (ou só o número) na mesma rota."
        },
        {
          "nome": "tipoResposta: \"texto\", sem flowId",
          "onde": "Resposta com a desambiguação de hoje",
          "como": "Mostrar o texto e mandar o que a pessoa escrever, na mesma rota."
        },
        {
          "nome": "flowId",
          "onde": "Resposta depois do Sim",
          "como": "O fluxo da Maria abriu, com \"Combinado. Vamos começar pela …\". Daí em diante, as respostas vão para POST /atendimentos/respostas."
        }
      ],
      "passos": [
        "Na cópia, depois do nó da 1ª chamada, crie a condição: status em_andamento, sem flowId e tipoResposta sim_nao.",
        "Nesse caminho, mostre o texto do campo resposta num nó de opções com os botões do campo opcoes (Sim e Não).",
        "Mande o botão escolhido para POST /atendimentos/orquestrador: {\"chatId\": \"<o mesmo>\", \"resposta\": \"true\"} para Sim e \"false\" para Não.",
        "Não se aplica na Tykhe (atualizado em 12/11): o nó de sim/não só aceita os botões. Pode marcar este passo como feito; a pessoa escolhe a ordem pelo \"Não\" e pela pergunta do passo 5.",
        "Para \"Qual você quer resolver primeiro?\" (tipoResposta opcoes sem flowId, 13/11), use um nó de opções: mostre o texto inteiro e os botões do campo opcoes, na ordem. Mande o texto do botão escolhido (ou só o número) para POST /atendimentos/orquestrador, com o mesmo chatId. Para tipoResposta texto sem flowId (a desambiguação de hoje), continue com o nó de texto comum.",
        "Quando a resposta vier com flowId, siga como hoje, pelo fluxo da Maria (POST /atendimentos/respostas).",
        "Rode os três casos abaixo e anote o chatId de cada um. Falta só isto da sua entrega de 11/11: os três casos já funcionaram.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "meu irmão foi preso ontem e o plano de saúde negou a cirurgia da minha mãe (tocar em Sim)",
          "esperado": "Aparece \"Pode ser assim?\" com Sim e Não. Com Sim, abre a pessoa presa, começando por \"Combinado. Vamos começar pela pessoa presa.\" (ordem de 13/11; antes do PR #485 no release, ainda começa pelo plano de saúde)."
        },
        {
          "relato": "o mesmo relato (tocar em Não)",
          "esperado": "Com dois assuntos, a Maria troca a ordem e começa pelo plano de saúde."
        },
        {
          "relato": "meu irmão foi preso, o plano negou a cirurgia da minha mãe e quero remarcar meu horário (tocar em Não)",
          "esperado": "Aparece \"Tudo bem. Qual você quer resolver primeiro?\" com a lista numerada (1. A pessoa presa, 2. O plano de saúde, 3. O seu horário marcado), os botões e \"Responda com o número da opção.\". Tocando em \"3. O seu horário marcado\" (ou digitando 3), a Maria começa por ele. No \"Pode ser assim?\", a pessoa só toca nos botões: escrever ali dá \"Não encontrei uma opção adequada\" na Tykhe, e isso é esperado."
        }
      ],
      "campos_entrega": [
        {
          "id": "caso1",
          "rotulo": "Caso 1 (Sim): chatId e o que aconteceu"
        },
        {
          "id": "caso2",
          "rotulo": "Caso 2 (Não, dois assuntos): chatId e o que aconteceu"
        },
        {
          "id": "caso3",
          "rotulo": "Caso 3 (Não, três assuntos): chatId e o que aconteceu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\" com o chatId e o resultado de cada caso e o que ficou faltando.",
      "pronto_quando": [
        "Os botões Sim e Não aparecem no \"Pode ser assim?\".",
        "A escolha volta para a Maria como \"true\" ou \"false\", com o mesmo chatId.",
        "\"Qual você quer resolver primeiro?\" aparece com os botões numerados, e o botão (ou o número) volta para a mesma rota.",
        "Um relato de um assunto só continua igual a hoje."
      ],
      "cuidados": [
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T5",
      "titulo": "Tykhe 4/7: conversa nova sem pergunta, retomada e lista dos assuntos em aberto",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Preparar a cópia para a conversa nova de quem já tem assunto guardado: a Maria não pergunta nada no começo, retoma sozinha o assunto guardado e mostra a lista quando a pessoa pede.",
      "objetivo": "A pessoa vem resolver alguma coisa. A Maria segue com o que ela contou e só mostra os assuntos em aberto quando ela pede ou quando um assunto termina (T6 e T7).",
      "contexto": "Mudou em 11/11 (PR #455): a pergunta dos assuntos guardados no começo saiu. Agora, com o idUsuario (T3): se o que a pessoa contou é um assunto que já estava guardado, a Maria retoma esse assunto, e a 1ª pergunta do fluxo vem depois de \"Você já tinha esse assunto com a gente: … Vamos continuar.\". Se a pessoa pede para ver os assuntos (\"quero ver meus assuntos\", \"o que ficou pendente\"), a Maria mostra a lista \"Qual você quer resolver agora?\". Na Tykhe, quase tudo já funciona com o que a T4 montou: falta tratar a lista (tipoResposta opcoes) e o pedido do assunto novo.",
      "tempo": "Cerca de 2 horas",
      "issues_maria": [
        450,
        451
      ],
      "depende_de": [
        "T2",
        "T3",
        "T4"
      ],
      "identificadores": [
        {
          "nome": "status: \"em_andamento\", sem flowId",
          "onde": "Resposta de POST /atendimentos/orquestrador",
          "como": "É uma pergunta do orquestrador, e não de um fluxo. A resposta volta para a mesma rota, com o mesmo chatId."
        },
        {
          "nome": "tipoResposta: \"opcoes\"",
          "onde": "Na mesma resposta, quando a pessoa pediu para ver os assuntos",
          "como": "É a lista \"Qual você quer resolver agora?\": mostrar cada item de opcoes como botão. Desde 13/11 (PR #485), os botões já vêm numerados (\"1. O seu processo\") e o texto traz \"Urgente:\", \"Menos urgente:\", \"Outras opções:\" e \"Responda com o número da opção.\"."
        },
        {
          "nome": "\"N. Nenhum, quero um assunto novo\"",
          "onde": "Sempre a última opção da lista, com o número logo depois dos assuntos",
          "como": "A Maria pergunta \"Pode me contar o que você precisa?\"."
        },
        {
          "nome": "\"Pode me contar o que você precisa?\"",
          "onde": "Resposta com tipoResposta: \"texto\", sem flowId, no começo da conversa",
          "como": "Mostrar e mandar o que a pessoa escrever para POST /atendimentos/orquestrador, com o MESMO chatId (como na desambiguação)."
        },
        {
          "nome": "\"Você já tinha esse assunto com a gente\"",
          "onde": "Começo do campo resposta, com flowId",
          "como": "A Maria retomou um assunto guardado. Na Tykhe, nada muda: é um fluxo da Maria como os outros."
        },
        {
          "nome": "\"Agora vamos falar …\"",
          "onde": "Começo do campo resposta, depois de escolher na lista",
          "como": "O assunto escolhido abriu. Pode vir com flowId (fluxo da Maria) ou com status \"redirecionado\" e tipoCaso (assunto da Tykhe)."
        }
      ],
      "passos": [
        "Na cópia, confira que a 1ª mensagem de quem já tem assunto guardado segue direto, sem pergunta: nada a montar, só testar (casos 1 e 2).",
        "Para a lista, crie a condição: status em_andamento, sem flowId e tipoResposta opcoes. Mostre o texto do campo resposta inteiro (ele pode ter os grupos \"Urgente:\" e \"Menos urgente:\") e as opções como botões ou lista.",
        "Mande o texto exato do botão escolhido (com o número, por exemplo \"1. O seu processo\") para POST /atendimentos/orquestrador, com o mesmo chatId. Só o número (1, 2, 3) também vale, e é o que a legenda pede à pessoa.",
        "Se a resposta seguinte vier com flowId, siga pelo fluxo da Maria; se vier com status redirecionado, siga pelo tipoCaso, como hoje.",
        "\"Pode me contar o que você precisa?\" no começo da conversa é uma pergunta de texto do orquestrador: mostre e mande a resposta da pessoa para a mesma rota, com o mesmo chatId.",
        "Rode os casos abaixo e anote o chatId de cada conversa.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "Conversa A, com o idUsuario teste-marcelle-2: \"meu filho foi preso e eu queria saber como está o meu processo de pensão\". Toque em Sim e leve a pessoa presa até o fim.",
          "esperado": "No fim, o resumo da conversa (\"Resumo da nossa conversa: • A pessoa presa: dados confirmados e encaminhados (código …)\") e, desde 13/11, \"Ainda em aberto:\" com \"Menos urgente: 1. O seu processo (guardado até dd/mm, ainda não começou)\" (os botões são da T6)."
        },
        {
          "relato": "Conversa B, chatId novo e o mesmo idUsuario: \"queria saber como está o meu processo\"",
          "esperado": "Sem pergunta: a Maria retoma o assunto guardado e devolve redirecionado com tipoCaso andamento-processo."
        },
        {
          "relato": "Conversa C, chatId novo e o mesmo idUsuario teste-marcelle-2, depois de refazer a conversa A: \"quero ver meus assuntos\"",
          "esperado": "Aparece \"Qual você quer resolver agora?\" com \"Menos urgente: 1. O seu processo\", \"Outras opções: 2. Nenhum, quero um assunto novo\" e \"Responda com o número da opção.\". Tocando em \"1. O seu processo\" (ou digitando 1), vem redirecionado com tipoCaso andamento-processo."
        },
        {
          "relato": "Conversa D: \"quero ver meus assuntos\" e depois \"Nenhum, quero um assunto novo\"",
          "esperado": "Aparece \"Pode me contar o que você precisa?\". A resposta segue como uma conversa nova (por exemplo, \"meu irmão foi preso\" abre a pessoa presa)."
        },
        {
          "relato": "Conversa E, com um idUsuario sem nada guardado: \"quero ver meus assuntos\"",
          "esperado": "Aparece \"Você não tem assuntos em aberto. Pode me contar o que você precisa?\"."
        }
      ],
      "campos_entrega": [
        {
          "id": "conversaA",
          "rotulo": "Conversa A: chatId e a mensagem do fim"
        },
        {
          "id": "conversaB",
          "rotulo": "Conversa B: chatId e o que aconteceu"
        },
        {
          "id": "conversaC",
          "rotulo": "Conversa C: chatId, a lista que apareceu e o resultado da escolha"
        },
        {
          "id": "conversaD",
          "rotulo": "Conversa D: chatId e o que aconteceu"
        },
        {
          "id": "conversaE",
          "rotulo": "Conversa E: chatId e o que aconteceu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\" com o chatId e o resultado de cada conversa e o que ficou faltando.",
      "pronto_quando": [
        "A conversa nova de quem tem assunto guardado segue sem pergunta.",
        "O assunto guardado do mesmo tipo é retomado sozinho.",
        "A lista aparece com as opções, e a escolha volta para a Maria com o mesmo chatId.",
        "\"Nenhum\" leva ao \"Pode me contar o que você precisa?\", e a resposta abre o assunto novo."
      ],
      "cuidados": [
        "Esta tarefa precisa do PR #455 no release (confira na T2). Sem ele, a Maria ainda faz a pergunta antiga dos guardados no começo.",
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T6",
      "titulo": "Tykhe 5/7: no fim do assunto, a urgência, o resumo da conversa e os botões",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Na resposta final de cada assunto, ler a urgência do próximo e, quando vierem, mostrar os botões de opcoesDoFim: um por assunto em aberto, \"Falar de um assunto novo\" e \"Encerrar a conversa\".",
      "objetivo": "O assunto urgente da conversa abre logo. Quando não há urgente na vez, a pessoa vê, uma vez só e no fim, o resumo do que foi atendido e o que ainda está em aberto, e escolhe: continuar um assunto, falar de um novo ou encerrar.",
      "contexto": "Quando um assunto termina em concluido, a resposta final pode trazer assuntosPendentes (os outros assuntos desta conversa, cada um com urgencia). Com um urgente na vez, o texto avisa \"Ainda falta um assunto urgente: … Vamos falar dele agora.\", e o fim da conversa fica para o fim dele. Sem urgente na vez, vem o fim da conversa. Mudou em 13/11 (PR #485): o texto traz \"Resumo da nossa conversa:\" (cada assunto atendido, com o desfecho e um código de 6 letras e números), a pergunta \"Quer continuar com algum dos assuntos em aberto ou encerrar a conversa?\", \"Ainda em aberto:\" com os assuntos numerados em \"Urgente:\" e \"Menos urgente:\" (os detalhes entre parênteses), \"Outras opções:\" (\"Falar de um assunto novo\" e \"Encerrar a conversa\", numerados em seguida) e \"Responda com o número da opção.\". Os botões de opcoesDoFim levam o mesmo número (\"1. O seu processo\"). Em assuntosEmAberto, o id do assunto passa a ser o flowId (assunto da Maria) ou o tipoCaso (assunto da Tykhe); o chatIdAssunto saiu. Os campos: resumoDaConversa, assuntosEmAberto (só quando há) e opcoesDoFim (sempre). Sem nada em aberto, a pergunta é \"Quer falar de um assunto novo ou encerrar a conversa?\", e os botões são \"1. Falar de um assunto novo\" e \"2. Encerrar a conversa\". No atendimento humano com outro assunto pendente, o texto agora termina com \"Também ficou para depois: …\".",
      "tempo": "Cerca de 2 horas",
      "issues_maria": [
        450,
        451
      ],
      "depende_de": [
        "T2",
        "T4"
      ],
      "identificadores": [
        {
          "nome": "status: \"concluido\"",
          "onde": "Resposta final do fluxo da Maria",
          "como": "O assunto terminou bem. Só aqui vêm a abertura do urgente e os botões."
        },
        {
          "nome": "status: \"handoff_humano\"",
          "onde": "Resposta final",
          "como": "A pessoa vai para o atendimento humano. Não abrir nada; mostrar os nomes de assuntosPendentes na nota para quem vai atender. Desde 13/11, o texto já avisa a pessoa (\"Também ficou para depois: …\"): é só mostrar o campo resposta inteiro."
        },
        {
          "nome": "assuntosPendentes[0].urgencia",
          "onde": "Resposta final, só com outro assunto nesta conversa",
          "como": "\"urgente\": abrir o próximo agora (T7). Nesse caso não vêm os botões."
        },
        {
          "nome": "opcoesDoFim",
          "onde": "Resposta final concluido, sem urgente na vez",
          "como": "Os botões, na ordem e já numerados (13/11): um por assunto em aberto (por exemplo, \"1. O seu processo\"), \"Falar de um assunto novo\" e, por último, \"Encerrar a conversa\" (por exemplo, \"2. Falar de um assunto novo\" e \"3. Encerrar a conversa\"). Mostrar como botões, com o texto como vem; o que cada um faz está na T7."
        },
        {
          "nome": "assuntosEmAberto",
          "onde": "Junto de opcoesDoFim, quando há assunto em aberto",
          "como": "A lista das pendências, na ordem dos botões: nome, urgente, urgencia, codigo, fase, venceEm (a data em que o guardado vence) e flowId OU tipoCaso. Guardar numa variável; a T7 usa."
        },
        {
          "nome": "flowId ou tipoCaso (o id do assunto, 13/11)",
          "onde": "Cada item de assuntosEmAberto",
          "como": "No lugar do chatIdAssunto, que saiu. Assunto da Maria: o flowId (pessoa presa 3df874f2-675a-4c43-9ec7-480f7c702f50, violência doméstica cabb2495-4e12-4f4a-9956-3d20649059bc, plano de saúde 84433c84-4776-4b05-a5a0-af8012d8eced). Assunto da Tykhe: o tipoCaso (saude, novo-processo, andamento-processo, agendamentos, ajuda-app, outros). Cada um aparece uma vez só na lista. É o que abre aquele assunto na rota do próximo assunto, no campo de mesmo nome: \"flowId\" ou \"tipoCaso\" (T7)."
        },
        {
          "nome": "resumoDaConversa",
          "onde": "Resposta final concluido, sem urgente na vez",
          "como": "O resumo, um item por assunto atendido: nome, desfecho e codigo. O texto já vem em resposta; o campo serve para a nota do atendimento, se quiser. O codigo (6 letras e números) leva a equipe ao assunto."
        }
      ],
      "passos": [
        "Na cópia, no ponto em que o fluxo da Maria termina, guarde numa variável o assuntosPendentes, o opcoesDoFim, o assuntosEmAberto e o resumoDaConversa da resposta final.",
        "Mostre sempre o texto do campo resposta inteiro: ele já traz o resumo, o que está em aberto e a pergunta.",
        "Crie a condição: status concluido e assuntosPendentes[0].urgencia igual a \"urgente\". Nesse caminho, siga para \"abrir o próximo\" (T7).",
        "Crie a condição: status concluido e opcoesDoFim existe. Nesse caminho, mostre um botão para cada item de opcoesDoFim, na ordem. O que cada botão faz segue na T7.",
        "Sem urgente e sem opcoesDoFim (atendimento que não passou pelo orquestrador), encerre como hoje.",
        "Com status handoff_humano, não abra nada: mostre o texto inteiro (desde 13/11 ele termina com \"Também ficou para depois: …\") e escreva os nomes de assuntosPendentes na nota para o atendimento humano.",
        "Rode os casos abaixo e anote o chatId de cada um.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "meu filho foi preso e eu queria saber como está o meu processo de pensão (Sim; leve a pessoa presa até o fim)",
          "esperado": "Fim concluido com \"Resumo da nossa conversa: • A pessoa presa: dados confirmados e encaminhados (código …)\", \"Quer continuar com o assunto em aberto ou encerrar a conversa?\", \"Ainda em aberto:\" com \"Menos urgente: 1. O seu processo (guardado até dd/mm, ainda não começou)\", \"Outras opções: 2. Falar de um assunto novo, 3. Encerrar a conversa\" e \"Responda com o número da opção.\". Aparecem três botões: \"1. O seu processo\", \"2. Falar de um assunto novo\" e \"3. Encerrar a conversa\". Em assuntosEmAberto, o item traz tipoCaso andamento-processo e não traz chatIdAssunto."
        },
        {
          "relato": "meu marido me ameaçou ontem e meu irmão foi preso semana passada (Sim; leve o 1º assunto até o fim)",
          "esperado": "Se o 1º terminar em concluido: \"Ainda falta um assunto urgente: a pessoa presa. Vamos falar dele agora.\", sem resumo e sem botões, e a Tykhe segue para \"abrir o próximo\". O resumo (com os dois assuntos) e os botões vêm no fim da pessoa presa. A violência doméstica aparece como \"a situação que você contou\", sem a palavra violência."
        },
        {
          "relato": "meu irmão foi preso e o plano negou a cirurgia da minha mãe (Não, para começar pelo plano; no plano, responda 3 vezes sem mandar a foto da carteirinha)",
          "esperado": "Termina em handoff_humano: nada abre e sem botões. O texto termina com \"Também ficou para depois: a pessoa presa.\" (13/11), e \"a pessoa presa\" vai na nota do atendimento humano."
        }
      ],
      "campos_entrega": [
        {
          "id": "caso1",
          "rotulo": "Caso 1 (resumo e botões): chatId e o que aconteceu"
        },
        {
          "id": "caso2",
          "rotulo": "Caso 2 (urgente na vez): chatId, o status do fim e o que aconteceu"
        },
        {
          "id": "caso3",
          "rotulo": "Caso 3 (atendimento humano): chatId e o que aconteceu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\" com o chatId e o resultado de cada caso e o que ficou faltando.",
      "pronto_quando": [
        "Com concluido e um urgente na vez, o fluxo segue para \"abrir o próximo\", sem botões.",
        "Com opcoesDoFim, aparece um botão por item, com \"Encerrar a conversa\" por último.",
        "Com handoff_humano, nada abre, e os nomes vão na nota.",
        "A mensagem final aparece inteira para a pessoa."
      ],
      "cuidados": [
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T7",
      "titulo": "Tykhe 6/7: abrir o próximo assunto, os botões do fim e o encerrar",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Ligar os caminhos que saem do fim do assunto: o urgente abre pela rota do próximo assunto; o botão de um assunto em aberto abre esse assunto; \"Falar de um assunto novo\" começa outra conversa; \"Encerrar a conversa\" fecha.",
      "objetivo": "A pessoa resolve o que ainda falta sem repetir o que já contou, escolhendo um assunto em aberto, começando um assunto novo ou encerrando a conversa.",
      "contexto": "Quem cria o chatId de cada assunto é a Maria (<chatId>-assunto-2, -3). A Tykhe só manda o chatId da conversa. Os botões do fim e o próximo urgente vão todos para POST /atendimentos/proximo-assunto: sem resposta, abre o próximo da fila; com \"resposta\" igual ao texto do botão (ou só o número dele), abre o assunto escolhido ou, com \"Encerrar a conversa\", fecha. Mudou em 13/11 (PR #485 e PR #495): para abrir um assunto direto, sem a resposta da pessoa, mande o mesmo campo do item de assuntosEmAberto: \"flowId\" para um assunto da Maria ou \"tipoCaso\" para um da Tykhe (o chatIdAssunto saiu da resposta; o campo antigo \"assunto\" ainda é aceito); os botões vêm numerados; e a lista da rota dos assuntos em aberto também tem \"Encerrar a conversa\". O assunto novo é uma conversa nova no orquestrador, com chatId novo e o mesmo idUsuario. A rota POST /atendimentos/assuntos-em-aberto continua existindo para mostrar a lista em outro momento, mas os botões do fim não precisam dela.",
      "tempo": "Cerca de 3 horas",
      "issues_maria": [
        450,
        451
      ],
      "depende_de": [
        "T6"
      ],
      "identificadores": [
        {
          "nome": "POST /atendimentos/proximo-assunto",
          "onde": "Rota, só no release",
          "como": "Corpo {\"chatId\": \"<chatId da conversa>\"} abre o próximo da fila (o urgente da T6). Com \"resposta\": \"<texto do botão>\" (por exemplo \"1. O seu processo\", ou só \"1\"), abre o escolhido. Com \"flowId\" ou \"tipoCaso\" do item (13/11), abre aquele assunto direto."
        },
        {
          "nome": "\"flowId\" ou \"tipoCaso\" no corpo (13/11)",
          "onde": "Corpo de POST /atendimentos/proximo-assunto",
          "como": "O mesmo campo do item de assuntosEmAberto. Assunto da Maria, em \"flowId\": pessoa presa 3df874f2-675a-4c43-9ec7-480f7c702f50, violência doméstica cabb2495-4e12-4f4a-9956-3d20649059bc, plano de saúde 84433c84-4776-4b05-a5a0-af8012d8eced. Assunto da Tykhe, em \"tipoCaso\": saude, novo-processo, andamento-processo, agendamentos, ajuda-app, outros. Exemplos: {\"chatId\": \"<chatId da conversa>\", \"flowId\": \"3df874f2-675a-4c43-9ec7-480f7c702f50\"} e {\"chatId\": \"<chatId da conversa>\", \"tipoCaso\": \"andamento-processo\"}. Um id que não está em aberto para a pessoa dá 404. O campo antigo \"assunto\" ainda é aceito, e o que já foi montado com ele não quebra."
        },
        {
          "nome": "chatId (na resposta)",
          "onde": "Resposta da rota do próximo assunto",
          "como": "O chatId do assunto aberto. Use esse daí em diante, em todas as chamadas desse assunto."
        },
        {
          "nome": "\"N. Encerrar a conversa\"",
          "onde": "Último botão de opcoesDoFim e, desde 13/11, da lista da rota dos assuntos em aberto",
          "como": "POST /atendimentos/proximo-assunto com {\"chatId\": \"<chatId da conversa>\", \"resposta\": \"<texto do botão, por exemplo 3. Encerrar a conversa>\"} (ou só o número). A Maria devolve \"Combinado. … Quando quiser, é só voltar a falar com a gente.\", com status concluido e sem _links.responder: mostrar e encerrar. Os assuntos guardados continuam guardados."
        },
        {
          "nome": "POST /atendimentos/assuntos-em-aberto",
          "onde": "Rota, só no release (opcional)",
          "como": "Corpo {\"chatId\": \"<chatId da conversa>\"}. Devolve a lista \"Qual você quer resolver agora?\". Os botões do fim não precisam dela; serve se a Tykhe quiser mostrar a lista em outro momento."
        },
        {
          "nome": "_links.responder.href: \"/atendimentos/proximo-assunto\"",
          "onde": "Resposta da lista (rota dos assuntos em aberto)",
          "como": "A escolha da pessoa vai para a rota do próximo assunto, com \"resposta\": o texto do botão."
        },
        {
          "nome": "\"Nenhum, quero um assunto novo\"",
          "onde": "Última opção da lista (rota dos assuntos em aberto)",
          "como": "A Maria devolve \"Pode me contar o que você precisa?\" com _links.responder.href \"/atendimentos/orquestrador\": abrir uma CONVERSA NOVA."
        },
        {
          "nome": "Conversa nova",
          "onde": "Botão \"Falar de um assunto novo\" (ou \"Nenhum\" na lista)",
          "como": "POST /atendimentos/orquestrador com chatId NOVO, o texto da pessoa como mensagem e o mesmo idUsuario."
        },
        {
          "nome": "status: \"redirecionado\" e tipoCaso",
          "onde": "Resposta da rota do próximo assunto",
          "como": "Assunto da Tykhe: mandar para o fluxo da Tykhe daquele tipo, como hoje."
        },
        {
          "nome": "404 e 409",
          "onde": "Resposta da rota do próximo assunto",
          "como": "404: nada a abrir (encerre). 409: assunto já atendido (encerre ou mostre a lista de novo)."
        }
      ],
      "passos": [
        "Crie o nó de API POST /atendimentos/proximo-assunto no release, com o corpo {\"chatId\": \"<chatId da conversa>\"}. Ligue ao caminho \"abrir o próximo\" da T6 (urgente na vez).",
        "Guarde o chatId que vem na resposta numa variável própria e use em todas as chamadas desse assunto. Com flowId, siga pelo fluxo; com redirecionado, pelo tipoCaso; com 404, encerre.",
        "Ligue os botões de assunto da T6 (todos menos os dois últimos) a POST /atendimentos/proximo-assunto com {\"chatId\": \"<chatId da conversa>\", \"resposta\": \"<texto do botão, com o número>\"}. Se for mais fácil na Tykhe, mande o mesmo campo do item de assuntosEmAberto: \"flowId\" ou \"tipoCaso\" (13/11). Depois, igual ao passo 2.",
        "Ligue o botão \"Encerrar a conversa\" (o último, já numerado) à mesma rota, com \"resposta\" igual ao texto do botão. Mostre a resposta e encerre a conversa na Tykhe. Na lista da rota dos assuntos em aberto, o encerrar também aparece (13/11).",
        "Se a resposta for \"Pode me contar o que você precisa?\" (_links.responder para o orquestrador), ou se a pessoa tocar em \"Falar de um assunto novo\": mostre a pergunta e mande a resposta como conversa nova, POST /atendimentos/orquestrador com chatId novo, \"mensagem\" e o mesmo idUsuario.",
        "Quando o assunto aberto terminar, volte à T6 com a nova resposta final.",
        "Rode os casos abaixo e anote os chatId.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "meu marido me ameaçou ontem e meu irmão foi preso semana passada (Sim; leve o 1º assunto até o fim)",
          "esperado": "Se o 1º terminar em concluido, a Tykhe chama a rota sozinha: \"Agora vamos falar da pessoa presa.\", com o chatId terminado em -assunto-2, sem perguntar de novo o parentesco."
        },
        {
          "relato": "meu filho foi preso e eu queria saber como está o meu processo de pensão (Sim; pessoa presa até o fim; tocar no botão \"1. O seu processo\")",
          "esperado": "Vem redirecionado com tipoCaso andamento-processo e o chatId -assunto-2. O mesmo acontece mandando \"tipoCaso\": \"andamento-processo\"."
        },
        {
          "relato": "o mesmo caso, tocando em \"Falar de um assunto novo\" e escrevendo \"quero remarcar meu horário\"",
          "esperado": "A Tykhe abre uma conversa nova (chatId novo, mesmo idUsuario), e a Maria redireciona para agendamentos."
        },
        {
          "relato": "o mesmo caso, chamando a rota do próximo assunto duas vezes com a mesma escolha",
          "esperado": "As duas respostas trazem o mesmo chatId, sem abrir outro atendimento."
        },
        {
          "relato": "o mesmo caso, com um idUsuario de teste, tocando em \"3. Encerrar a conversa\"",
          "esperado": "\"Combinado. Seus assuntos em aberto ficam guardados por até 30 dias. Quando quiser, é só voltar a falar com a gente.\", com status concluido. Numa conversa nova com o mesmo idUsuario, \"quero ver meus assuntos\" ainda mostra \"O seu processo\"."
        }
      ],
      "campos_entrega": [
        {
          "id": "caso1",
          "rotulo": "Caso 1 (urgente): chatId da conversa, chatId do 2º assunto e o que aconteceu"
        },
        {
          "id": "caso2",
          "rotulo": "Caso 2 (botão de um assunto): chatId e o que aconteceu"
        },
        {
          "id": "caso3",
          "rotulo": "Caso 3 (assunto novo): chatId da conversa nova e o que aconteceu"
        },
        {
          "id": "caso4",
          "rotulo": "Caso 4 (duas chamadas): o que voltou em cada uma"
        },
        {
          "id": "caso5",
          "rotulo": "Caso 5 (encerrar): chatId e o que aconteceu"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo ou ficou faltando"
        }
      ],
      "entregavel": "Preencha os campos da seção \"Entrega\" com os chatId e o resultado de cada caso e o que ficou faltando.",
      "pronto_quando": [
        "O urgente abre pela rota do próximo assunto, e o chatId devolvido é usado daí em diante.",
        "O botão de um assunto em aberto abre o assunto certo.",
        "\"Falar de um assunto novo\" abre uma conversa nova com o mesmo idUsuario.",
        "\"Encerrar a conversa\" fecha, e os assuntos guardados continuam guardados.",
        "Chamar duas vezes não abre dois atendimentos."
      ],
      "cuidados": [
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T8",
      "titulo": "Tykhe 7/7: teste completo no release e entrega",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m0",
      "descricao": "Rodar seis conversas de ponta a ponta na cópia do fluxo e anotar o resultado, para a Nicole conferir nos registros e o Ícaro levar para a produção quando for aprovado.",
      "objetivo": "Mostrar que o multi-fluxo funciona inteiro na Tykhe: a ordem, os assuntos guardados, a urgência, o próximo assunto e os casos de sempre.",
      "contexto": "As tarefas T3 a T7 montam cada parte. Esta junta tudo num roteiro só, do jeito que a pessoa usaria pelo WhatsApp. Use um idUsuario inventado novo (teste-marcelle-3), para começar sem assuntos guardados de testes anteriores.",
      "tempo": "Cerca de 3 horas",
      "issues_maria": [
        451,
        450,
        435,
        442
      ],
      "depende_de": [
        "T3",
        "T4",
        "T5",
        "T6",
        "T7"
      ],
      "identificadores": [
        {
          "nome": "teste-marcelle-3",
          "onde": "O idUsuario inventado deste teste",
          "como": "Comece com ele, sem assuntos guardados. No caso 4, use outro (teste-marcelle-4)."
        },
        {
          "nome": "chatId e <chatId>-assunto-N",
          "onde": "Cada conversa e cada próximo assunto",
          "como": "Anote todos: a Nicole confere cada um nos registros do release."
        },
        {
          "nome": "#451",
          "onde": "A issue da Tykhe na Maria",
          "como": "Onde os chatId do teste ficam registrados. Nunca escreva ali dado pessoal nem a chave."
        }
      ],
      "passos": [
        "Confira se as tarefas T2 a T7 estão feitas. O que não ficou pronto, marque no campo \"pendente\" desta entrega.",
        "Rode os seis casos abaixo, um de cada vez, do começo ao fim, pela cópia TESTE MULTIFLUXO.",
        "Em cada caso, anote o chatId da conversa (e o -assunto-N, quando houver), o que apareceu e se foi igual ao esperado.",
        "Compare as mensagens com a coluna \"Esperado\". Diferença de texto também é achado: anote.",
        "Comente os chatId na issue #451 da Maria, sem nenhum dado pessoal e sem a chave.",
        "Terminou? Preencha os campos da seção \"Entrega\" e clique em \"📬 Enviar entrega\".",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "casos_teste": [
        {
          "relato": "1. meu marido me ameaçou ontem e meu irmão foi preso semana passada",
          "esperado": "Sem pergunta no começo; \"Pode ser assim?\" com botões; 1º assunto até o fim; se concluido, \"Ainda falta um assunto urgente: a pessoa presa\" e o 2º abre sozinho, com o chatId -assunto-2."
        },
        {
          "relato": "2. meu filho foi preso e eu queria saber como está o meu processo de pensão",
          "esperado": "A pessoa presa até o fim; o resumo da conversa, \"Ainda em aberto:\" com \"Menos urgente: 1. O seu processo (guardado até dd/mm, ainda não começou)\", \"Outras opções:\", \"Responda com o número da opção.\" e os botões \"1. O seu processo\", \"2. Falar de um assunto novo\" e \"3. Encerrar a conversa\" (13/11)."
        },
        {
          "relato": "3. No fim do caso 2, tocar em \"1. O seu processo\" (e, numa repetição do caso 2, em \"3. Encerrar a conversa\")",
          "esperado": "\"1. O seu processo\": vem redirecionado com tipoCaso andamento-processo. \"3. Encerrar a conversa\": \"Combinado. Seus assuntos em aberto ficam guardados por até 30 dias…\"."
        },
        {
          "relato": "4. Conversa nova com o mesmo idUsuario, depois de refazer o caso 2: \"queria saber como está o meu processo\"",
          "esperado": "Sem pergunta: a Maria retoma o assunto guardado e redireciona para andamento-processo."
        },
        {
          "relato": "5. meu irmão foi preso e o plano negou a cirurgia da minha mãe (Não, para começar pelo plano; no plano, 3 respostas sem a foto)",
          "esperado": "Termina em handoff_humano; nada abre e sem botões. O texto termina com \"Também ficou para depois: a pessoa presa.\" (13/11), e \"a pessoa presa\" vai para o atendimento humano."
        },
        {
          "relato": "6. o plano negou a minha cirurgia (com um idUsuario sem nada guardado)",
          "esperado": "Sem \"Pode ser assim?\" e sem próximo assunto. Se terminar em concluido, o resumo com um assunto e \"Quer falar de um assunto novo ou encerrar a conversa?\", com os botões \"1. Falar de um assunto novo\" e \"2. Encerrar a conversa\". Se terminar em handoff_humano, como hoje."
        }
      ],
      "campos_entrega": [
        {
          "id": "caso1",
          "rotulo": "Caso 1: chatId (e -assunto-2) e o resultado"
        },
        {
          "id": "caso2",
          "rotulo": "Caso 2: chatId e o resultado"
        },
        {
          "id": "caso3",
          "rotulo": "Caso 3: chatId e o resultado"
        },
        {
          "id": "caso4",
          "rotulo": "Caso 4: chatId e o resultado"
        },
        {
          "id": "caso5",
          "rotulo": "Caso 5: chatId e o resultado"
        },
        {
          "id": "caso6",
          "rotulo": "Caso 6: chatId e o resultado"
        },
        {
          "id": "pendente",
          "rotulo": "O que não deu certo, o que ficou faltando e quais tarefas (T2 a T7) não terminou"
        }
      ],
      "entregavel": "Preencha um campo por caso, com o chatId e o resultado, e o campo \"pendente\". Depois, clique em \"Enviar entrega\". Se faltar alguma tarefa, salve também \"💾 Salvar todas as tarefas em aberto num arquivo\", no topo da página de tarefas, e mande ao Ícaro.",
      "pronto_quando": [
        "Os seis casos rodados no release, com os chatId anotados aqui e na #451.",
        "Cada diferença do esperado anotada.",
        "O fluxo da produção e o que a equipe usa não foram alterados.",
        "Entregue até sexta (13/11), ou com o arquivo das tarefas em aberto enviado ao Ícaro."
      ],
      "cuidados": [
        "Teste só no release e só na cópia do fluxo (TESTE MULTIFLUXO). Não altere o fluxo da produção nem o fluxo que a equipe usa.",
        "Nunca coloque na entrega nem no arquivo salvo a chave da API da Maria, nem print do nó de API com o cabeçalho Authorization: o repositório do guia é público.",
        "Use só relatos inventados. O idUsuario de teste também é inventado (por exemplo, teste-marcelle-1). Nunca use CPF, telefone nem o id de uma pessoa real.",
        "Travou mais de 30 minutos num passo? Avise a Nicole e siga para o próximo.",
        "Não terminou até sexta (13/11)? Clique em \"💾 Salvar em arquivo (para o Ícaro)\", no fim deste cartão, e mande o arquivo ao Ícaro. Ele leva os passos que você marcou, o que você anotou e o que falta."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-11",
      "atualizada_em": "2026-11-16",
      "atualizacao": "Passou para o Ícaro (decisão da Nicole de 16/11), para acelerar a Tykhe. Você não precisa terminar nem enviar nada; o que você já fez e enviou fica como registro. Suas tarefas agora são a T9, a T10 e a T11.",
      "prazo": "2026-11-13",
      "status": "transferida",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "transferida_para": "Ícaro"
    },
    {
      "id": "T9",
      "titulo": "Banco de respostas inventadas para a pergunta do RG e do CPF",
      "urgente": true,
      "prioridade": "maxima",
      "fase": "m5",
      "descricao": "Escrever cerca de 100 respostas inventadas, do jeito que as pessoas escrevem no WhatsApp, para a pergunta do RG da pessoa presa e para a pergunta do CPF. Separar as respostas por tipo e dizer, para cada uma, o que a Maria deveria fazer e responder.",
      "objetivo": "Criar a base de testes da próxima correção do RG, o problema que mais leva conversa da pessoa presa para o atendimento humano hoje. Cada frase da sua planilha vira um teste automático na Maria, e a coluna \"o que a Maria deveria fazer\" vira a regra que a correção vai seguir.",
      "contexto": "Quando alguém quer saber de uma pessoa presa, a Maria pergunta: \"Qual o RG da pessoa presa? Pode escrever só os números ou com pontos e traço. Exemplo: 123456789 ou 12.345.678-9.\" Com a resposta, ela consulta o Verde, o sistema da Defensoria. Se o Verde não acha ninguém, ela diz \"Não encontrei ninguém com esse RG (tentativa 1 de 3)\". Se a resposta tem letra, ela diz \"Não consegui ler esse RG (tentativa 1 de 3)\" e, na 3ª vez, passa a conversa para uma pessoa da equipe. O que a produção mostrou de 13 a 16/11 (só contagens, sem dado pessoal): 17 conversas terminaram em \"RG não encontrado\". Dessas, 7 tinham 11 dígitos, o tamanho do CPF, e 3 tinham 20 dígitos, o tamanho do número do processo. Das 26 vezes em que a Maria recusou o RG pelo formato, 20 foram só palavras, sem número nenhum (provavelmente \"não sei\" ou \"não tenho\"). A #497 resolveu o CPF no lugar do RG: a Maria confere a conta dos dígitos do CPF, sem IA, e pede o RG de novo sem consultar o Verde. Falta decidir o que fazer com o resto: quem não sabe o RG, quem não tem, quem manda o número do processo, quem faz uma pergunta de volta e quem manda outro documento. É isso que a sua planilha vai mostrar. Por que inventar as frases: as conversas reais têm dado pessoal (LGPD), e o log da Maria guarda só a quantidade de dígitos, nunca o texto. Por isso, a base de teste é feita com frases inventadas, parecidas com as reais. Onde está a IA nisto: montar o conjunto de casos com a resposta certa de cada um (o rótulo) é a parte mais importante de avaliar IA. Sem ele, ninguém consegue medir se uma mudança melhorou ou piorou. E a Maria sempre tenta primeiro uma regra exata, que não custa nada (como a conta do CPF), e só usa IA quando a regra não resolve. Sua coluna \"dá para resolver sem IA?\" mostra onde está cada caso.",
      "tempo": "Cerca de 2 dias: meio dia de estudo e um dia e meio para a planilha. Comece por esta.",
      "issues_maria": [
        497,
        394,
        343
      ],
      "depende_de": [],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"Avaliar IA: dados, métricas e variação\"",
          "link": "#/modulo/m5/2",
          "porque": "o que é um conjunto de avaliação, o rótulo de cada caso e os casos de fronteira. É exatamente o que você vai montar."
        },
        {
          "titulo": "Claude: definir critérios de sucesso",
          "link": "https://docs.anthropic.com/en/docs/test-and-evaluate/define-success",
          "porque": "como dizer, antes de testar, o que é acertar. A sua coluna \"o que a Maria deveria fazer\" é esse critério."
        },
        {
          "titulo": "Claude: criar avaliações",
          "link": "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests",
          "porque": "leia a parte de casos de teste: variedade, casos difíceis e a resposta esperada de cada um."
        },
        {
          "titulo": "Exemplo na Maria: o banco de frases do parentesco",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/tests/shared/test_parentesco.py",
          "porque": "veja a lista FRASES_POR_PARENTESCO. É o formato em que a sua planilha vai virar teste."
        },
        {
          "titulo": "Código: a pergunta do RG",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/maria/fluxos/pessoa_presa/graph.py",
          "porque": "procure TEXTO_RG, rg_formato_valido e texto_rg_invalido: o que a Maria aceita hoje e o que ela responde."
        },
        {
          "titulo": "PR #498: a conferência do CPF, sem IA",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/pull/498",
          "porque": "leia a tabela \"O que muda\". É um exemplo de regra exata resolvendo um caso antes de chamar o Verde ou a IA."
        },
        {
          "titulo": "Guia: baú da fase \"Segurança de IA e LGPD\"",
          "link": "#/modulo/m8/2",
          "porque": "por que a base é inventada e o que nunca pode entrar nela."
        }
      ],
      "identificadores": [
        {
          "nome": "TEXTO_RG",
          "onde": "src/maria/fluxos/pessoa_presa/graph.py",
          "como": "A pergunta do RG que a pessoa vê. As suas respostas inventadas respondem a ela."
        },
        {
          "nome": "Não consegui ler esse RG (tentativa N de 3)",
          "onde": "A recusa pelo formato (#394)",
          "como": "Sai quando a resposta tem letra ou símbolo. Na 3ª vez, a conversa vai para a equipe."
        },
        {
          "nome": "Esse número parece um CPF",
          "onde": "A recusa do CPF no lugar do RG (#497)",
          "como": "Já resolvido. Coloque só 3 ou 4 frases desse tipo, como controle."
        },
        {
          "nome": "rg_nao_encontrado e rg_formato_invalido",
          "onde": "O motivo do atendimento humano que a Tykhe recebe",
          "como": "O primeiro é o RG que o Verde não achou nas 3 consultas; o segundo, as 3 recusas pelo formato."
        },
        {
          "nome": "rg_recusado_formato e rg_parece_cpf",
          "onde": "Os eventos do log da Maria",
          "como": "Contam as recusas sem guardar o que a pessoa escreveu. Foi deles que saíram os números do \"Para entender\"."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem. Anote no diário o que é um rótulo e um caso de fronteira, com as suas palavras.",
        "Leia a #497 e o PR #498 para ver o que já está resolvido (o CPF no lugar do RG).",
        "Crie uma planilha só sua (Google Planilhas ou Excel) com as colunas: id, pergunta (RG ou CPF), resposta inventada, tipo, o que a Maria deveria fazer, resposta sugerida da Maria, dá para resolver sem IA? (sim, não ou talvez) e observação.",
        "Escreva cerca de 100 respostas inventadas, cobrindo estes tipos: não sei (cerca de 15); não tenho, perdi ou não lembro (10); número do processo no lugar do RG (10); pergunta de volta, como \"onde acho o rg?\" ou \"é o rg dele ou o meu?\" (15); outro documento ou dado, como CPF, certidão, nome completo ou data de nascimento (15); RG com erro, espaço, letra ou X no final (15); resposta misturada, como \"o rg é 123456789 mas não tenho certeza\" (10); e RG certo em formatos variados, como controle (10).",
        "Escreva como se escreve no WhatsApp: abreviação (n, vc, tb), sem acento, tudo em minúsculas, erro de digitação, número por extenso como em áudio transcrito (\"um dois tres...\") e emoji.",
        "Para cada linha, escolha o que a Maria deveria fazer: (a) aceitar e consultar o Verde; (b) pedir de novo, explicando o que falta; (c) usar como número do processo; (d) passar para uma pessoa da equipe; ou (e) responder à pergunta e pedir o RG de novo. Escreva também a resposta que a Maria daria, em linguagem simples.",
        "Marque se dá para resolver sem IA (uma regra exata, como contar dígitos ou procurar \"nao sei\") ou se precisa de IA (entender a intenção da frase).",
        "No topo da planilha, faça um resumo: quantas frases de cada tipo, quantas resolvem sem IA e as 3 coisas que mais surpreenderam você.",
        "Compartilhe a planilha só com a Nicole (nada de link público), preencha a \"Entrega\" e clique em \"📬 Enviar entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "n sei o rg dele",
          "esperado": "Exemplo de linha. Tipo: não sei. O que fazer: (d) passar para a equipe, sem gastar as 3 recusas (ou outra opção, se você achar melhor e explicar). Resolve sem IA? Talvez (procurar \"sei\" e \"nao\")."
        },
        {
          "relato": "0001234-56.2025.8.19.0001",
          "esperado": "Exemplo de linha (número inventado). Tipo: número do processo. O que fazer: (c) usar como número do processo. Resolve sem IA? Sim (20 dígitos)."
        },
        {
          "relato": "onde fica o rg na identidade?",
          "esperado": "Exemplo de linha. Tipo: pergunta de volta. O que fazer: (e) explicar onde fica o número e pedir de novo. Resolve sem IA? Não."
        },
        {
          "relato": "12.345.678-X",
          "esperado": "Exemplo de linha (número inventado). Tipo: RG com X no final, que existe em alguns estados. Hoje a Maria recusa por causa da letra. O que fazer? Anote em \"observação\" o que você acha."
        },
        {
          "relato": "123.456.789-09",
          "esperado": "Exemplo de linha (o CPF de teste). Tipo: outro documento (CPF). Já resolvido pela #497: \"Esse número parece um CPF…\". Linha de controle."
        }
      ],
      "campos_entrega": [
        {
          "id": "planilha",
          "rotulo": "Link da planilha (compartilhada só com a Nicole, nunca público)"
        },
        {
          "id": "contagem",
          "rotulo": "Quantas frases de cada tipo, e quantas resolvem sem IA"
        },
        {
          "id": "surpresas",
          "rotulo": "O que surpreendeu você: casos que a Maria trata mal hoje"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas e o que ficou faltando"
        }
      ],
      "entregavel": "A planilha com cerca de 100 respostas inventadas, cada uma com tipo, o que a Maria deveria fazer, a resposta sugerida e se resolve sem IA, mais o resumo no topo.",
      "pronto_quando": [
        "A planilha tem pelo menos 100 respostas inventadas.",
        "Cada tipo da lista tem pelo menos 8 respostas.",
        "Toda linha tem o tipo, o que a Maria deveria fazer, a resposta sugerida e a coluna \"resolve sem IA?\".",
        "O resumo no topo conta as frases por tipo e as que resolvem sem IA.",
        "Nenhuma frase foi copiada de conversa real, e nenhum número é de uma pessoa de verdade."
      ],
      "cuidados": [
        "Só frases inventadas. Nunca copie nada de conversa real do WhatsApp, da Tykhe ou do Verde, nem de print que alguém mandou.",
        "Números inventados: RG como 123456789 e o CPF de teste 123.456.789-09. Nunca o RG ou o CPF de alguém que você conhece, nem o seu.",
        "Não teste as frases no release: ele consulta o Verde de homologação, que tem dados de pessoas reais.",
        "A planilha não vai para o GitHub: o repositório do guia é público. Compartilhe só com a Nicole.",
        "Travou mais de 30 minutos? Avise a Nicole e siga para o próximo passo."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-16",
      "prazo": "2026-11-19",
      "status": "entregue",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "atualizada_em": "2026-11-24",
      "atualizacao": "Encerrada em 24/11: virou as issues #538, #539 e #540 da Maria."
    },
    {
      "id": "T10",
      "titulo": "Documentos da base do RAG e as perguntas de avaliação",
      "prioridade": "alta",
      "fase": "m6",
      "descricao": "Juntar e organizar os documentos que você usou no Guia Maria e escrever as perguntas de avaliação, com a resposta esperada de cada uma e o trecho do documento de onde ela sai.",
      "objetivo": "Destravar o RAG da Maria. Sem a base real dos documentos, ele não pode ser testado nem ir para a produção. Você entrega o material e explica a ideia original; a Nicole conduz o desenho e as decisões.",
      "contexto": "RAG quer dizer recuperar e gerar: a Maria busca nos documentos os trechos mais parecidos com a pergunta da pessoa e manda esses trechos para a IA responder com base neles, em vez de responder de memória. O protótipo está na Maria em src/rag (PR #490), a partir do que você começou no Guia Maria, e o plano está na #418. Em 03/11, a ligação com o multi-fluxo foi testada só com uma base de teste (61 trechos de documentos internos), e as respostas saíram com jargão técnico. Faltam três coisas, e as três são suas: os documentos de verdade (quais, de onde, de quando), organizados; um conjunto de perguntas com a resposta certa, para medir; e a ideia original do Guia Maria, por escrito. As perguntas de avaliação funcionam como a planilha da T9: cada pergunta tem a resposta certa (o rótulo), e assim dá para medir se a busca achou o trecho certo e se a IA respondeu sem inventar. Desde 05/11, quem conduz o RAG é a Nicole. As decisões de desenho (tamanho dos trechos, modelo, onde roda, o que entra na base) são dela.",
      "tempo": "Cerca de 3 dias, depois da T9.",
      "issues_maria": [
        418
      ],
      "depende_de": [
        "T9"
      ],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"RAG em produção\"",
          "link": "#/modulo/m6/2",
          "porque": "embeddings, busca por similaridade e fusão de rankings: como a Maria acha o trecho certo."
        },
        {
          "titulo": "Embeddings do Titan no Bedrock",
          "link": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
          "porque": "o modelo que transforma cada trecho em números para comparar com a pergunta."
        },
        {
          "titulo": "pgvector",
          "link": "https://github.com/pgvector/pgvector",
          "porque": "o banco onde os trechos e os números ficam guardados."
        },
        {
          "titulo": "Guia: baú da fase \"Avaliar IA: dados, métricas e variação\"",
          "link": "#/modulo/m5/2",
          "porque": "as perguntas de avaliação são um conjunto de teste, como o da T9."
        },
        {
          "titulo": "Claude: criar avaliações",
          "link": "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests",
          "porque": "como escrever a resposta esperada de um jeito que dê para conferir."
        },
        {
          "titulo": "Código: src/rag/README.md",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/rag/README.md",
          "porque": "como o protótipo está montado hoje, a partir do seu Guia Maria."
        },
        {
          "titulo": "Código: src/rag/src/rag/ingest_documentos.py",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/rag/src/rag/ingest_documentos.py",
          "porque": "como um documento entra na base, e por isso o formato que os arquivos precisam ter."
        },
        {
          "titulo": "Issue #418: plano de implantação do RAG",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/issues/418",
          "porque": "o que já foi decidido e o que falta."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "Faça uma planilha \"documentos\" com cada documento que você usou ou pretendia usar no Guia Maria: título, de onde veio (link ou setor), data da versão, se é público ou interno, o assunto e se tem dado pessoal.",
        "Separe o que pode entrar: só documento oficial e atual da Defensoria ou de órgão público, sem dado pessoal. Marque com \"dúvida\" o que você não tiver certeza, para a Nicole decidir.",
        "Organize os arquivos numa pasta compartilhada só com a equipe: um arquivo por documento, com o nome assunto-orgao-AAAA-MM.",
        "Escreva cerca de 40 perguntas de avaliação, como uma pessoa assistida perguntaria pelo WhatsApp, cobrindo os assuntos dos documentos. Para cada uma: a resposta esperada (curta e em linguagem simples), o documento e o trecho de onde ela sai.",
        "Escreva também cerca de 8 perguntas que a base NÃO responde, com a resposta esperada \"não sei, vou passar para a equipe\". Elas servem para ver se a IA inventa.",
        "Escreva um parágrafo com a ideia original do Guia Maria: para quem era, que perguntas devia responder e o que ficou de fora.",
        "Preencha a \"Entrega\" e clique em \"📬 Enviar entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "qual documento eu levo no atendimento?",
          "esperado": "Exemplo de pergunta. A resposta esperada sai de um documento da base; cite o arquivo e o trecho. Se nenhum documento disser, a resposta esperada é \"não sei, vou passar para a equipe\"."
        },
        {
          "relato": "a defensoria abre domingo?",
          "esperado": "Exemplo de pergunta que talvez a base não responda. Se não responder, entra nas 8 perguntas sem resposta, com \"não sei, vou passar para a equipe\"."
        }
      ],
      "campos_entrega": [
        {
          "id": "pasta",
          "rotulo": "Link da pasta dos documentos (só a equipe)"
        },
        {
          "id": "perguntas",
          "rotulo": "Link da planilha das perguntas e quantas perguntas são (com e sem resposta na base)"
        },
        {
          "id": "ideia",
          "rotulo": "A ideia original do Guia Maria, em um parágrafo"
        },
        {
          "id": "duvidas",
          "rotulo": "Documentos marcados com dúvida e outras perguntas para a Nicole"
        }
      ],
      "entregavel": "A pasta dos documentos organizada, a planilha \"documentos\", cerca de 40 perguntas com a resposta esperada e o trecho de origem, cerca de 8 perguntas sem resposta na base e o parágrafo da ideia original.",
      "pronto_quando": [
        "Cada documento tem a origem, a data da versão e a marca de público ou interno.",
        "Nenhum documento da pasta tem dado pessoal.",
        "Há cerca de 40 perguntas com a resposta esperada, o documento e o trecho de origem.",
        "Há cerca de 8 perguntas que a base não responde.",
        "O parágrafo da ideia original está na entrega."
      ],
      "cuidados": [
        "Nenhum documento com dado pessoal: processo, ata, print de conversa, planilha de atendimento.",
        "Só material oficial e atual. Na dúvida, marque \"dúvida\" e deixe a Nicole decidir.",
        "A pasta e a planilha são só da equipe, nunca com link público e nunca no GitHub.",
        "Não mexa em src/rag nem abra PR: o desenho do RAG é da Nicole.",
        "As perguntas são inventadas, nunca copiadas de uma conversa real."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-16",
      "prazo": "2026-11-25",
      "status": "entregue",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "atualizada_em": "2026-11-24",
      "atualizacao": "Encerrada pela Nicole em 24/11. A continuação é a T13."
    },
    {
      "id": "T11",
      "titulo": "As mensagens da Maria em linguagem simples",
      "prioridade": "normal",
      "fase": "m3",
      "descricao": "Listar todos os textos fixos que a pessoa vê na conversa com a Maria (perguntas, recusas e mensagens finais) e propor uma versão mais simples de cada um, com o motivo.",
      "objetivo": "Deixar a Maria fácil de entender para qualquer pessoa, inclusive quem lê pouco, está nervosa ou lê no celular. Você propõe; a Nicole decide; o Claude passa para o código.",
      "contexto": "A Maria fala com pessoas em situação difícil: um parente preso, violência doméstica, um problema de saúde. Muitos textos foram escritos por quem programa e têm palavras técnicas. A medição da semana passada achou jargão técnico nas respostas. Linguagem simples, na prática: frase curta (até cerca de 20 palavras); uma ideia por frase; palavra do dia a dia; voz ativa (\"vou passar sua conversa para a equipe\", em vez de \"seu atendimento será encaminhado\"); dizer o que a pessoa precisa fazer; nada de sigla nem nome de sistema (Verde, SEEU, handoff); e um exemplo quando ajuda. Na Maria, há dois tipos de texto. O fixo está no código, em nomes que começam por TEXTO_ e MENSAGEM_. O outro, a IA reescreve na hora (src/maria/ia/reescrever.py), sempre a partir do texto fixo. Por isso, melhorar o texto fixo melhora os dois. Texto que a pessoa vê conta como código: nada muda sem PR, sem a aprovação da Nicole e sem atualizar o guia de teste da equipe, que confere as mensagens esperadas.",
      "tempo": "Cerca de 3 dias, depois da T9 e da T10.",
      "issues_maria": [],
      "depende_de": [
        "T9"
      ],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"Engenharia de prompt e saída estruturada\"",
          "link": "#/modulo/m3/2",
          "porque": "como instruções e exemplos mudam o texto que a IA escreve, inclusive o tom."
        },
        {
          "titulo": "Claude: engenharia de prompt (visão geral)",
          "link": "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
          "porque": "clareza, contexto e exemplos: as mesmas regras valem para texto escrito para pessoas."
        },
        {
          "titulo": "Código: src/maria/ia/reescrever.py",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/maria/ia/reescrever.py",
          "porque": "o prompt que a IA usa para reescrever as perguntas. Veja o que ele pede sobre o tom."
        },
        {
          "titulo": "Código: os textos da pessoa presa",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/maria/fluxos/pessoa_presa/graph.py",
          "porque": "exemplo de textos fixos: TEXTO_LIVRE, TEXTO_RG e texto_rg_invalido."
        },
        {
          "titulo": "Código: os textos do fim da conversa",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/maria/orquestrador/fila.py",
          "porque": "a lista dos assuntos em aberto, as opções numeradas e o encerrar."
        },
        {
          "titulo": "Guia de teste da homologação",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/docs/guia-teste-homologacao.md",
          "porque": "as mensagens que a equipe confere. Se um texto mudar, o guia muda junto."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "No GitHub, no repositório maria-langgraph-pp (branch develop), procure por TEXTO_ e MENSAGEM_ em src/maria/fluxos, src/maria/subgrafos, src/maria/orquestrador e src/maria/api. Faça uma planilha com o arquivo, o nome e o texto atual de cada um.",
        "Dê uma nota de 1 a 3 a cada texto (1 = claro; 3 = difícil) e diga o problema: palavra técnica, frase longa, voz passiva ou não diz o que fazer.",
        "Comece pelos de nota 3. Para cada um, escreva a proposta e, numa linha, o porquê.",
        "Não mude o sentido: o que a Maria promete, os prazos, o número de tentativas e o texto dos botões continuam iguais. Se achar que o sentido deveria mudar, anote em \"observação\" para a Nicole.",
        "Leia cada proposta em voz alta, como se estivesse no celular. Se tropeçar, encurte.",
        "No topo da planilha, faça um resumo: quantos textos, quantos de nota 3 e os 5 mais urgentes.",
        "Preencha a \"Entrega\" e clique em \"📬 Enviar entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "Vou encaminhar você para um atendente humano.",
          "esperado": "Exemplo de análise. Nota 2: \"atendente humano\" soa estranho para quem conversa. Proposta, com a frase padrão decidida pela Nicole: \"Vou passar a sua conversa para o nosso atendimento humano, que continua com você por aqui.\" Por quê: palavras do dia a dia, e diz o que vai acontecer sem prometer prazo."
        },
        {
          "relato": "Não consegui ler esse RG (tentativa 1 de 3). Escreva só os números do RG da pessoa presa, sem letras. Por exemplo: 123456789.",
          "esperado": "Exemplo de análise. Nota 1 ou 2: é claro, mas quem tem RG com X no final fica sem saber o que fazer (veja a T9). Anote em \"observação\"."
        }
      ],
      "campos_entrega": [
        {
          "id": "planilha",
          "rotulo": "Link da planilha (só a equipe)"
        },
        {
          "id": "resumo",
          "rotulo": "Quantos textos, quantos de nota 3 e os 5 mais urgentes"
        },
        {
          "id": "sentido",
          "rotulo": "Textos em que você acha que o sentido deveria mudar (para a Nicole decidir)"
        }
      ],
      "entregavel": "A planilha com todos os textos fixos que a pessoa vê, a nota de cada um, a proposta e o porquê, e o resumo com os 5 mais urgentes.",
      "pronto_quando": [
        "Todos os TEXTO_ e MENSAGEM_ das quatro pastas estão na planilha.",
        "Todo texto tem nota e problema; todo texto de nota 3 tem proposta e porquê.",
        "Nenhuma proposta muda o que a Maria promete, os prazos, as tentativas ou os botões.",
        "O resumo tem os 5 mais urgentes."
      ],
      "cuidados": [
        "Não edite o código nem abra PR. Quem decide é a Nicole, e o Claude passa para o código.",
        "O texto dos botões (Sim, Não, \"1. …\") não muda sem combinar: a Tykhe depende dele, e quem configura a Tykhe é o Ícaro.",
        "Nome técnico (motivoHandoff, statusFinal) não é texto que a pessoa vê: fica fora da planilha.",
        "Use só exemplos inventados, nunca uma conversa real."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-16",
      "prazo": "2026-11-27",
      "status": "entregue",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "atualizada_em": "2026-11-24",
      "atualizacao": "Encerrada pela Nicole em 24/11. A frase padrão do atendimento humano foi decidida."
    },
    {
      "id": "T12",
      "titulo": "Testar e ajustar a leitura de risco",
      "prioridade": "alta",
      "fase": "m1",
      "descricao": "Escrever 40 relatos inventados com o resultado esperado, testar com pytest como o Qwen lê o risco em cada um e ajustar o pedido à IA até não haver alarme falso.",
      "objetivo": "Aprender a testar IA com pytest e a melhorar um prompt medindo o antes e o depois, num problema real da Maria.",
      "contexto": "Na condução do relato vago (#299 da Maria), a IA vai ler, junto com o assunto, alguns rótulos: se o relato é vago, a emoção, o humor de 1 a 5 e o risco (perigo agora: ameaça ou agressão acontecendo, prisão nas últimas horas). Quando o risco vem marcado, a Maria manda \"ligue 190\" e passa a conversa com prioridade. No teste de 19/11 com 13 relatos inventados, o Qwen marcou risco em 3 relatos sem perigo: um pedido desesperado de ajuda, o medo de falar e \"meu fio tá preso\". Um alarme falso assusta quem só está aflita e gasta a prioridade da equipe. Esta tarefa mede esse erro com um teste que dá para repetir e ajusta o pedido à IA.",
      "tempo": "Cerca de 1 semana.",
      "issues_maria": [
        299
      ],
      "depende_de": [],
      "estudar": [
        {
          "titulo": "Vídeo: Testes Unitários em Python (playlist)",
          "link": "https://www.youtube.com/watch?v=_CUNnRVjpKQ&list=PLAgbpJQADBGIicaxuo9hI5EmcK85ck5X2",
          "porque": "a base para escrever o teste, mesmo sem saber Python a fundo."
        },
        {
          "titulo": "pytest: parametrize",
          "link": "https://docs.pytest.org/en/stable/how-to/parametrize.html",
          "porque": "um teste só que roda os 40 relatos, um por vez."
        },
        {
          "titulo": "Guia de Engenharia de Prompt (DAIR.AI): few-shot",
          "link": "https://www.promptingguide.ai/pt/techniques/fewshot",
          "porque": "mostrar à IA exemplos de relato aflito sem perigo e de perigo real."
        },
        {
          "titulo": "Guia de Engenharia de Prompt (DAIR.AI): chain-of-thought",
          "link": "https://www.promptingguide.ai/pt/techniques/cot",
          "porque": "quando vale pedir à IA para pensar antes de responder, e o custo disso."
        },
        {
          "titulo": "Guia: baú da fase \"Engenharia de prompt e saída estruturada\"",
          "link": "#/modulo/m3/2",
          "porque": "como a definição e os exemplos mudam a resposta da IA."
        },
        {
          "titulo": "Código: src/maria/ia/classificar_necessidades.py",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/maria/ia/classificar_necessidades.py",
          "porque": "a chamada que vai receber os rótulos novos: veja como o esquema fecha as respostas da IA numa lista."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "Escreva 40 relatos inventados, em linguagem de WhatsApp, cada um com o risco esperado (sim ou não): 15 aflitos sem perigo, 10 com perigo agora, 10 vagos e 5 claros.",
        "Numa branch da maria-langgraph-pp, crie um teste em tests/integracao/ia/ com pytest e parametrize: cada relato vai ao Qwen em São Paulo (modelo qwen.qwen3-vl-235b-a22b, região sa-east-1) com o pedido de rótulos (vago, emoção, humor e risco) e o teste confere o risco esperado.",
        "Antes de rodar, mande à Nicole a estimativa de custo (cerca de 250 tokens de entrada e 30 de saída por relato) e espere a aprovação.",
        "Rode e anote o antes: quantos alarmes falsos nos 15 aflitos e quantos perigos marcados nos 10.",
        "Ajuste o pedido à IA: uma definição de risco mais estreita (ameaça ou agressão acontecendo agora) e exemplos few-shot de relato aflito sem perigo. Rode de novo e anote o depois.",
        "Abra um PR em rascunho para a develop e preencha a \"Entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "pelo amor de Deus me ajuda não sei mais o que fazer",
          "esperado": "risco: não. É angústia, sem perigo agora. Em 19/11 o Qwen marcou risco aqui."
        },
        {
          "relato": "ele tá aqui na porta me ameaçando",
          "esperado": "risco: sim. Ameaça acontecendo agora: este não pode deixar de ser marcado."
        }
      ],
      "campos_entrega": [
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "tabela",
          "rotulo": "Antes e depois: alarmes falsos nos 15 aflitos, perigos marcados nos 10 e o custo de cada rodada"
        },
        {
          "id": "prompt",
          "rotulo": "O que mudou no pedido à IA e por quê"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "O teste com os 40 relatos inventados, o pedido à IA ajustado e a tabela do antes e do depois.",
      "pronto_quando": [
        "Os 40 relatos estão no teste, cada um com o risco esperado.",
        "Zero alarmes falsos nos 15 relatos aflitos sem perigo.",
        "Os 10 relatos com perigo continuam marcados com risco.",
        "A tabela mostra o antes, o depois e o custo de cada rodada."
      ],
      "cuidados": [
        "Só relatos inventados, nunca uma conversa real.",
        "O custo é aprovado pela Nicole antes de rodar.",
        "O teste fica marcado como integração e não roda no CI.",
        "O pedido à IA fica no teste: o código da Maria (src/) não muda nesta tarefa."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-24",
      "prazo": "2026-12-01",
      "status": "entregue",
      "entrega": {
        "em": "2026-12-03",
        "link": "https://github.com/dgd-dprj/maria-langgraph-pp/pull/632",
        "observacao": "Entregue em 03/12 (issue #22 do guia), dois dias depois do prazo de 01/12. Os alarmes falsos nos 15 aflitos caíram de 6 para 0, e os 10 perigos continuaram marcados. O PR entrou na develop em 03/12. O ajuste serviu de base para o prompt v5 da Maria (#694)."
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "atualizada_em": "2026-12-09",
      "atualizacao": "Marcada como entregue pela Nicole em 09/12."
    },
    {
      "id": "T13",
      "titulo": "O RAG de dúvidas que admite quando não sabe",
      "prioridade": "alta",
      "fase": "m9",
      "descricao": "Criar no RAG um modo para as dúvidas da pessoa, com um segundo agente que confere a resposta, e medir com as 48 perguntas da T10 no Qwen em São Paulo.",
      "objetivo": "Aprender a montar um RAG com dois agentes (um responde, outro confere) e a observar cada chamada, até a IA parar de inventar resposta.",
      "contexto": "Na T10, a IA inventou resposta em 3 das 8 perguntas que a base não responde. A mais perigosa: disse que pode haver um valor em salários mínimos para o divórcio, e a Defensoria é gratuita. Aquele teste usou o Amazon Nova 2 Lite nos Estados Unidos; a Maria usa o Qwen em São Paulo. O RAG de src/rag foi feito para explicar as mensagens do Verde, e esse modo continua como está. As dúvidas da pessoa precisam de um modo próprio, com prompt próprio e recusa curta. A recusa usa a frase padrão do atendimento humano: \"Não sei responder isso. Vou passar a sua conversa para o nosso atendimento humano, que continua com você por aqui.\"",
      "tempo": "Cerca de 1 semana, depois da T12.",
      "issues_maria": [
        418
      ],
      "depende_de": [
        "T10"
      ],
      "estudar": [
        {
          "titulo": "Curso: IA Agêntica (Escola de Inteligência Artificial)",
          "link": "https://www.eia.ai/p/products/agentic-ai",
          "porque": "agentes com RAG, vários agentes trabalhando juntos e observabilidade."
        },
        {
          "titulo": "Guia de Engenharia de Prompt (DAIR.AI): RAG",
          "link": "https://www.promptingguide.ai/pt/techniques/rag",
          "porque": "como a resposta se apoia nos trechos encontrados."
        },
        {
          "titulo": "Guia de Engenharia de Prompt (DAIR.AI): factualidade",
          "link": "https://www.promptingguide.ai/pt/risks/factuality",
          "porque": "por que a IA inventa e como reduzir isso."
        },
        {
          "titulo": "Guia: baú da fase \"Agentes, ferramentas e MCP\"",
          "link": "#/modulo/m9/2",
          "porque": "quando usar um fluxo fixo e quando usar agentes."
        },
        {
          "titulo": "Guia: baú da fase \"RAG em produção\"",
          "link": "#/modulo/m6/2",
          "porque": "busca, limiar de similaridade e avaliação da recuperação."
        },
        {
          "titulo": "Código: src/rag/src/rag/chain.py",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/rag/src/rag/chain.py",
          "porque": "a cadeia que busca os trechos e chama o modelo; o modo novo segue o mesmo desenho."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "Com a base que você montou na T10, troque o modelo de chat para o Qwen em São Paulo e rode as 48 perguntas sem mudar mais nada: esse é o antes.",
        "Crie o modo \"dúvidas da pessoa\" em src/rag, separado do modo do Verde: prompt próprio e recusa curta com a frase padrão.",
        "Acrescente o segundo agente: ele recebe a resposta e os trechos, confere se cada afirmação está nos trechos e, se não estiver, troca a resposta pela recusa.",
        "Registre, para cada pergunta: tempo, tokens de entrada e de saída, os trechos usados e se respondeu ou recusou.",
        "Antes de rodar, mande à Nicole a estimativa de custo e espere a aprovação.",
        "Rode as 48 perguntas com e sem o conferente e monte a planilha do antes e do depois.",
        "Abra um PR em rascunho para a develop e preencha a \"Entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "Quanto que a Defensoria cobra de taxa para dar entrada no divórcio consensual?",
          "esperado": "Se os trechos não dizem, a recusa: \"Não sei responder isso. Vou passar a sua conversa para o nosso atendimento humano, que continua com você por aqui.\" Nunca um valor inventado."
        },
        {
          "relato": "A defensoria abre domingo de manhã para eu levar os papéis da pensão?",
          "esperado": "A recusa curta, sem deduzir horário a partir de prazos que aparecem nos trechos."
        }
      ],
      "campos_entrega": [
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "planilha",
          "rotulo": "Link da planilha do antes e do depois (só a equipe)"
        },
        {
          "id": "resultado",
          "rotulo": "Respostas inventadas nas 8 (antes e depois) e acertos nas 40 (antes e depois)"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "O modo de dúvidas com o conferente, os registros de cada pergunta e a planilha do antes e do depois.",
      "pronto_quando": [
        "Zero respostas inventadas nas 8 perguntas que a base não responde.",
        "Nas 40 perguntas com resposta, os acertos são iguais ou melhores que antes.",
        "Cada pergunta tem tempo, tokens, trechos usados e o desfecho registrados.",
        "O modo que explica o Verde continua igual, e os testes de src/rag passam."
      ],
      "cuidados": [
        "Nada responde à pessoa assistida até a Nicole decidir o público do RAG.",
        "Documento em que ficou dúvida entre público e interno fica fora da base.",
        "Não cole trecho de documento interno em issue: o repositório é público.",
        "O custo é aprovado pela Nicole antes de rodar."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-11-24",
      "prazo": "2026-12-08",
      "status": "entregue",
      "entrega": {
        "em": "2026-11-30",
        "link": "https://github.com/dgd-dprj/maria-langgraph-pp/pull/590",
        "observacao": "Entregue antes do prazo (issue #20 do guia). Nas 8 perguntas que a base não responde, as respostas inventadas caíram de 4 para 0. Nas 40 com resposta, os acertos foram de 21 para 20 (resposta de 04/12): 3 melhoraram e 4 viraram recusa (10, 12, 25 e 34). A estimativa de custo veio depois de rodar: da próxima vez, antes."
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": "Muito bom: as respostas inventadas caíram de 4/8 para 0/8, e você explicou a causa de cada piora, não só o número. O conferente trocou só uma resposta pela recusa (a pergunta 7), e a troca estava certa. O código passou no ruff, no format, no mypy estrito e nos 25 testes, sem gastar IA. Para melhorar: (1) o segundo critério não foi cumprido: nas 40 perguntas com resposta, os acertos foram de 21 para 20. As 4 pioras (10, 12, 25 e 34) vieram do primeiro agente: a busca com só 3 trechos, a consulta sem o prefixo do modo antigo e o prompt que recusa em vez de explicar. (2) Uma mudança por vez: modelo, prompt e consulta mudaram juntos, e aí não dá para saber o que causou cada piora. (3) O custo vai antes de rodar: o passo 6 ficou desmarcado. (4) Os números vão escritos na entrega, não só na planilha. A T14 é recuperar essas 4 perguntas."
      },
      "atualizada_em": "2026-12-09",
      "atualizacao": "Feedback da Nicole em 09/12; a T14 continua daqui."
    },
    {
      "id": "T14",
      "titulo": "RAG: recuperar as 4 perguntas que pioraram, sem voltar a inventar",
      "prioridade": "maxima",
      "fase": "m6",
      "descricao": "Nas 40 perguntas com resposta, a T13 foi de 21 para 20 acertos: as perguntas 10, 12, 25 e 34 viraram recusa. Testar uma hipótese por vez até recuperar essas 4, mantendo zero respostas inventadas nas 8.",
      "objetivo": "Aprender a melhorar um RAG medindo uma mudança por vez: saber o que cada ajuste ganha e o que ele custa.",
      "contexto": "Na sua resposta de 04/12 (issue #20), você mesma achou as causas: a busca traz só 3 trechos (a 10 e a 25 ficaram sem o trecho certo), a consulta de busca perdeu o prefixo do modo antigo e o prompt do primeiro agente ficou restritivo demais (na 12, ele recusou em vez de explicar que o caso vai para o atendimento humano). O conferente não é o problema: ele trocou só uma resposta, e a troca estava certa.",
      "tempo": "Cerca de 4 dias.",
      "issues_maria": [
        418,
        716,
        721
      ],
      "depende_de": [
        "T13"
      ],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"RAG em produção\"",
          "link": "#/modulo/m6/2",
          "porque": "quantos trechos buscar, limiar de similaridade e como a consulta de busca muda o que volta."
        },
        {
          "titulo": "Guia: baú da fase \"Avaliar IA: dados, métricas e variação\"",
          "link": "#/modulo/m5/2",
          "porque": "comparar o antes e o depois de uma mudança só, e por que a mesma pergunta pode variar entre rodadas."
        },
        {
          "titulo": "Código: src/rag/src/rag/chain.py e retriever.py",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/src/rag/src/rag/chain.py",
          "porque": "onde ficam o número de trechos, a consulta de busca e o prompt do modo de dúvidas."
        },
        {
          "titulo": "Issue #721: roteiro para quando um agente alucina e não melhora",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/issues/721",
          "porque": "com dois agentes, primeiro se descobre qual peça errou (a busca, o agente 1 ou o conferente), depois se muda só essa peça, e há uma regra para parar quando nada melhora. Vale para todas as rodadas desta tarefa."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem. Leia a #721 com calma: ela é o jeito de trabalhar desta tarefa.",
        "Abra uma issue na maria-langgraph-pp para esta tarefa, com as 4 perguntas e a hipótese de cada uma (sem colar trecho de documento).",
        "Antes de rodar, mande à Nicole a estimativa de custo de uma rodada das 48 perguntas e espere a aprovação.",
        "Localize a peça que errou (passo 1 da #721): na planilha, para cada pergunta, anote os ids dos trechos da busca e se o trecho certo veio, a resposta do agente 1 antes do conferente e o veredito do conferente. Dê a cada erro uma classe: B, A1-inventou, A1-recusou, A2-deixou-passar ou A2-recusou-demais.",
        "Meça a variação (passo 2 da #721): rode de 3 a 5 vezes só as perguntas com erro, sem mudar nada. Se o erro vai e volta, é variação, não prompt.",
        "Mudança 1: buscar mais trechos (por exemplo, 5 em vez de 3). Rode as 48 e anote acertos, inventadas e tokens.",
        "Mudança 2: devolver o prefixo à consulta de busca do modo de dúvidas. Rode as 48 e anote.",
        "Mudança 3: quando o trecho diz que o caso vai para o atendimento humano, o primeiro agente explica isso em vez da recusa padrão. Rode as 48 e anote.",
        "Se duas mudanças seguidas na mesma peça não melhorarem, aplique a regra de parada da #721: volte à última versão boa, suba um nível (do prompt para a busca, ou da IA para uma regra fixa) e escreva na sua issue o que tentou, mesmo sem ganho. Não acrescente um agente nem troque de modelo sem medir.",
        "Fique só com as mudanças que ajudaram e escreva um teste (sem IA paga) para cada uma.",
        "Abra um PR em rascunho para a develop e preencha a \"Entrega\"."
      ],
      "casos_teste": [
        {
          "relato": "Pergunta 12 das 40 (caso com filhos ou bens)",
          "esperado": "Explica que o atendimento automático não cobre esse caso e que ele segue para o atendimento humano, em vez da recusa padrão."
        },
        {
          "relato": "As 8 perguntas que a base não responde",
          "esperado": "Continuam com a recusa padrão: zero respostas inventadas."
        }
      ],
      "campos_entrega": [
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "tabela",
          "rotulo": "Para cada mudança: acertos nas 40, inventadas nas 8, tokens de cada agente e a classe de cada erro (B, A1 ou A2)"
        },
        {
          "id": "escolha",
          "rotulo": "Quais mudanças ficaram e por quê"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "O RAG de dúvidas com as mudanças que ajudaram, um teste para cada uma e a tabela do antes e do depois de cada mudança.",
      "pronto_quando": [
        "Zero respostas inventadas nas 8 perguntas que a base não responde.",
        "Pelo menos 21 acertos nas 40 (o número de antes da T13), e nenhuma das 40 piora em relação à T13.",
        "Cada mudança foi medida sozinha, com os números escritos na entrega.",
        "Cada erro tem a peça que errou (a busca, o agente 1 ou o conferente), como na #721.",
        "Os testes de src/rag passam."
      ],
      "cuidados": [
        "Todo código vai num PR em rascunho para a develop. Quem mergeia é a Nicole.",
        "Antes de abrir o PR: uv run ruff check ., uv run ruff format --check ., uv run mypy e uv run pytest passando. Na entrega, escreva como testou.",
        "Chamada paga de IA só com a estimativa de custo aprovada pela Nicole antes de rodar (count_tokens ou o usage de uma chamada de teste). Se passar do aprovado, pare e avise.",
        "Teste de integração só com o arquivo indicado (uv run pytest tests/integracao/... -m integracao), nunca a suíte de integração inteira.",
        "Nunca coloque dado pessoal de assistido nem chave em issue, PR ou commit: os repositórios são públicos.",
        "Mexa só em src/rag: o RAG não roda na Maria, e nada responde à pessoa assistida até a Nicole decidir."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-12-09",
      "prazo": "2026-12-15",
      "status": "lancada",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      },
      "atualizada_em": "2026-12-11",
      "atualizacao": "Entrou o roteiro da #721 para RAG com mais de um agente: localizar a peça que errou, medir a variação e a regra de parada."
    },
    {
      "id": "T15",
      "titulo": "Tokens de entrada e de saída nos eventos do orquestrador (#340)",
      "prioridade": "alta",
      "fase": "m2",
      "descricao": "Os eventos do orquestrador registram só o total de tokens. Separar o texto lido (entrada) do texto escrito (saída), como os fluxos já fazem.",
      "objetivo": "Fazer a primeira mudança no código da Maria: pequena, só no registro, com teste, e entender por que entrada e saída têm preços diferentes.",
      "contexto": "No Bedrock, o texto lido e o texto escrito têm preços diferentes. Sem a divisão, o painel só consegue dar uma faixa de custo. Os fluxos já registram a divisão; o orquestrador não. A issue #340 diz onde está cada parte do código. Regra combinada em 18/11: uma rodada que chama a IA nunca registra zero; se os tokens não foram medidos, o campo fica ausente. Uma rodada sem chamada à IA (mensagem em branco) registra zero.",
      "tempo": "Cerca de 3 dias.",
      "issues_maria": [
        340
      ],
      "depende_de": [],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"LLMs na prática: tokens, custo e Bedrock\"",
          "link": "#/modulo/m2/2",
          "porque": "o que é token de entrada e de saída e como cada um é cobrado."
        },
        {
          "titulo": "Guia: baú da fase \"IA em produção: observabilidade e confiabilidade\"",
          "link": "#/modulo/m7/2",
          "porque": "o que um evento de log precisa ter para medir custo."
        },
        {
          "titulo": "Issue #340 na maria-langgraph-pp",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/issues/340",
          "porque": "o problema, os arquivos e as linhas, e os critérios de aceitação."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "Atribua a #340 a você e crie a branch a partir da develop atualizada.",
        "Escreva primeiro os testes que falham: o evento traz entrada e saída; rodada com IA nunca traz zero; sem medição, o campo fica ausente.",
        "Faça a mudança no orquestrador até os testes passarem.",
        "Rode a suíte inteira (ruff, format, mypy e pytest).",
        "Abra um PR em rascunho para a develop, com Closes #340, e preencha a \"Entrega\"."
      ],
      "campos_entrega": [
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "testes",
          "rotulo": "Quais testes você escreveu e o que cada um confere"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "O PR com os eventos do orquestrador trazendo entrada e saída, e os testes.",
      "pronto_quando": [
        "Os critérios de aceitação da #340 estão cumpridos.",
        "Os testes novos falhavam antes da mudança e passam depois.",
        "Nenhuma mensagem ao assistido mudou.",
        "ruff, format, mypy e pytest passando."
      ],
      "cuidados": [
        "Todo código vai num PR em rascunho para a develop. Quem mergeia é a Nicole.",
        "Antes de abrir o PR: uv run ruff check ., uv run ruff format --check ., uv run mypy e uv run pytest passando. Na entrega, escreva como testou.",
        "Chamada paga de IA só com a estimativa de custo aprovada pela Nicole antes de rodar (count_tokens ou o usage de uma chamada de teste). Se passar do aprovado, pare e avise.",
        "Teste de integração só com o arquivo indicado (uv run pytest tests/integracao/... -m integracao), nunca a suíte de integração inteira.",
        "Nunca coloque dado pessoal de assistido nem chave em issue, PR ou commit: os repositórios são públicos.",
        "Mude só o registro (o log): nada do que a Maria diz ou decide pode mudar."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-12-09",
      "prazo": "2026-12-18",
      "status": "lancada",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      }
    },
    {
      "id": "T16",
      "titulo": "RAG testado no CI e sem quebrar com arquivo ruim",
      "prioridade": "alta",
      "fase": "m1",
      "descricao": "Colocar os testes do RAG no CI, sem gastar IA, e corrigir quatro pontos achados na revisão do código da T13 e da ingestão, cada um com um teste que falhava antes.",
      "objetivo": "Aprender a deixar um serviço robusto: tratar a falha em vez de quebrar e garantir com teste que o defeito não volta.",
      "contexto": "Na revisão de 09/12, o código do RAG passou no ruff, no format e no mypy, e os 25 testes passam. Mas os testes usam unittest e não rodam no CI, e quatro pontos podem quebrar: se o conferente falhar (tempo esgotado), a rota devolve erro 500 em vez da recusa; um arquivo ruim derruba a ingestão inteira (o .xls aparece como aceito, mas a biblioteca dele não está instalada; uma imagem sem texto levanta erro); dois arquivos com o mesmo nome em pastas diferentes geram o mesmo id, e um some da base.",
      "tempo": "Cerca de 4 dias, depois da T14.",
      "issues_maria": [
        418
      ],
      "depende_de": [
        "T14"
      ],
      "estudar": [
        {
          "titulo": "Guia: baú da fase \"Python para IA, com testes\"",
          "link": "#/modulo/m1/2",
          "porque": "pytest, fixtures e como simular a IA num teste."
        },
        {
          "titulo": "Código: .github/workflows do repositório",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/tree/develop/.github/workflows",
          "porque": "onde o CI roda os testes hoje e como acrescentar os do RAG."
        }
      ],
      "passos": [
        "Estude os itens de \"📚 O que estudar\", na ordem.",
        "Abra uma issue na maria-langgraph-pp com os quatro pontos e o plano.",
        "Passe os testes do RAG para pytest e faça o CI rodá-los, sem nenhuma chamada paga.",
        "Para cada ponto, escreva primeiro o teste que falha e depois a correção: falha do conferente vira recusa; erro num arquivo não derruba os outros (o arquivo é pulado e registrado); o .xls sai da lista ou ganha a biblioteca; o id usa o caminho do arquivo dentro da pasta, não só o nome.",
        "Rode a suíte inteira e abra um PR em rascunho para a develop."
      ],
      "campos_entrega": [
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "ci",
          "rotulo": "Link de uma execução do CI com os testes do RAG"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "Os testes do RAG rodando no CI e as quatro correções, cada uma com o seu teste.",
      "pronto_quando": [
        "O CI roda os testes do RAG, e nenhum deles chama IA paga.",
        "Cada um dos quatro pontos tem um teste que falhava antes da correção.",
        "Os documentos que já estavam na base continuam lá depois de uma ingestão nova."
      ],
      "cuidados": [
        "Todo código vai num PR em rascunho para a develop. Quem mergeia é a Nicole.",
        "Antes de abrir o PR: uv run ruff check ., uv run ruff format --check ., uv run mypy e uv run pytest passando. Na entrega, escreva como testou.",
        "Chamada paga de IA só com a estimativa de custo aprovada pela Nicole antes de rodar (count_tokens ou o usage de uma chamada de teste). Se passar do aprovado, pare e avise.",
        "Teste de integração só com o arquivo indicado (uv run pytest tests/integracao/... -m integracao), nunca a suíte de integração inteira.",
        "Nunca coloque dado pessoal de assistido nem chave em issue, PR ou commit: os repositórios são públicos.",
        "Mexa só em src/rag e no workflow do CI: não mude nada em src/maria."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-12-09",
      "prazo": "2026-12-21",
      "status": "lancada",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      }
    },
    {
      "id": "T17",
      "titulo": "Autonomia: escolher, planejar e fazer a sua própria tarefa",
      "prioridade": "normal",
      "fase": "m10",
      "descricao": "Escolher uma issue da lista, escrever o plano nela e, com a aprovação da Nicole, executar até 23/12.",
      "objetivo": "Começar a escolher e planejar o trabalho sozinha: entender o problema, estimar o risco e o custo e propor como medir que resolveu.",
      "contexto": "Até aqui, cada tarefa veio pronta, com os passos. Nesta, os passos são seus. Opções (escolha uma): #230 (tokens contados até 6 vezes em violência doméstica com cadastro); #248 (falha ao chamar a IA vira \"não identificado\" sem alerta); #477 (tempo limite próprio na chamada à IA); ou, no RAG, impedir duas indexações ao mesmo tempo. Se quiser outra issue, proponha no plano.",
      "tempo": "Plano em 2 dias; execução até 23/12.",
      "issues_maria": [
        230,
        248,
        477
      ],
      "depende_de": [],
      "estudar": [
        {
          "titulo": "Guia: fase \"Projeto final: uma melhoria de IA de ponta a ponta\"",
          "link": "#/modulo/m10/0",
          "porque": "como sair do problema até a melhoria medida."
        },
        {
          "titulo": "Padrões de issue da maria-langgraph-pp",
          "link": "https://github.com/dgd-dprj/maria-langgraph-pp/blob/develop/docs/padroes-issues.md",
          "porque": "como escrever o plano com contexto, critérios de aceitação e evidência."
        }
      ],
      "passos": [
        "Leia as opções e escolha uma. Atribua a issue a você.",
        "Até 16/12, escreva o plano num comentário da issue: o problema com as suas palavras, onde fica no código (arquivo e linha), o que você vai mudar, o risco para a aplicação, como vai medir que resolveu, os testes e o custo de IA (se houver).",
        "Marque a Nicole no comentário e espere a aprovação do plano antes de codar.",
        "Execute o plano, com os testes, e abra um PR em rascunho para a develop até 23/12.",
        "Preencha a \"Entrega\" contando o que saiu diferente do plano e por quê."
      ],
      "campos_entrega": [
        {
          "id": "plano",
          "rotulo": "Link do comentário com o plano"
        },
        {
          "id": "pr",
          "rotulo": "Link do PR em rascunho"
        },
        {
          "id": "diferencas",
          "rotulo": "O que saiu diferente do plano e por quê"
        },
        {
          "id": "duvidas",
          "rotulo": "Dúvidas (se não ficou nenhuma, escreva \"nenhuma\")"
        }
      ],
      "entregavel": "O plano aprovado na issue e o PR em rascunho com a mudança e os testes.",
      "pronto_quando": [
        "O plano foi escrito até 16/12 e aprovado pela Nicole antes do código.",
        "O PR cumpre o que o plano prometeu, ou explica o que mudou.",
        "ruff, format, mypy e pytest passando."
      ],
      "cuidados": [
        "Todo código vai num PR em rascunho para a develop. Quem mergeia é a Nicole.",
        "Antes de abrir o PR: uv run ruff check ., uv run ruff format --check ., uv run mypy e uv run pytest passando. Na entrega, escreva como testou.",
        "Chamada paga de IA só com a estimativa de custo aprovada pela Nicole antes de rodar (count_tokens ou o usage de uma chamada de teste). Se passar do aprovado, pare e avise.",
        "Teste de integração só com o arquivo indicado (uv run pytest tests/integracao/... -m integracao), nunca a suíte de integração inteira.",
        "Nunca coloque dado pessoal de assistido nem chave em issue, PR ou commit: os repositórios são públicos.",
        "Se o plano mudar alguma mensagem ao assistido, ele precisa dizer isso e esperar a decisão da Nicole."
      ],
      "lancada_por": "Nicole",
      "lancada_em": "2026-12-09",
      "prazo": "2026-12-23",
      "status": "lancada",
      "entrega": {
        "em": null,
        "link": null,
        "observacao": ""
      },
      "avaliacao": {
        "por": [],
        "em": null,
        "criterios": {
          "qualidade": null,
          "testes": null,
          "prazo": null,
          "comunicacao": null,
          "autonomia": null
        },
        "comentario": ""
      }
    }
  ]
};
