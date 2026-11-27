import type {
  EducationEntry,
  ExperienceEntry,
  ProjectCopy,
  ProjectId,
  ProjectPageCopy,
  ServiceCopy,
  ServiceId,
} from './types'

/** Textos em português. Fonte: Figma "Portfolio-2026" (node 18:968). */
export const pt = {
  htmlLang: 'pt-BR',

  meta: {
    title: 'Leonardo Rebouças — Design claro. Entrega impecável.',
    description:
      'Leonardo Rebouças — designer de UX e UI web e mobile em Curitiba. Crio sites e apps que funcionam bem, são fáceis de usar e convencem já no primeiro olhar.',
  },

  language: {
    switchLabel: 'Trocar idioma',
    options: {
      pt: { short: 'BR', label: 'Português (Brasil)' },
      en: { short: 'EN', label: 'English' },
    },
  },

  nav: {
    ariaLabel: 'Principal',
    homeLabel: 'Ir para o início',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    links: [
      { label: 'Projetos', href: '#projetos' },
      { label: 'Sobre mim', href: '#sobre' },
      { label: 'Serviços', href: '#servicos' },
      { label: 'Experiência', href: '#experiencia' },
    ],
    cta: { label: 'Contato', href: '#contato' },
  },

  hero: {
    tagline: 'UX & Web/MOBILE Design · CURITIBA',
    titleBefore: 'Oi,',
    titleAfter: 'eu sou o Leo!',
    photoAlt: 'Retrato de Leonardo Rebouças',
    scrollHint: 'Ver os projetos',
    lead: 'Crio sites e apps que funcionam bem, são fáceis de usar e convencem já no primeiro olhar.',
  },

  projectsSection: {
    eyebrow: '// Projetos',
    title: 'Meus projetos selecionados.',
    lead: 'Projetos selecionados que mostram como ideias viram sites modernos e funcionais, com um conceito bem definido, bom design e uma implementação que funciona em qualquer tela.',
  },

  projects: {
    bikcraft: {
      tag: 'Web Design, UI Design, HTML e CSS',
      title: 'Bikcraft',
      description: 'Projeto criado em curso de uma loja conceitual de bicicletas artesanais e elétricas.',
      artAlt: 'Logotipo Bikcraft',
    },
    pulsar: {
      tag: 'Web Design, UI Design, Landing page, Projeto conceitual',
      title: 'Pulsar X2 Bruce Lee ed.',
      description:
        'Página moderna e minimalista para apresentar o mouse Pulsar X2 em sua edição limitada do Bruce Lee.',
      artAlt: 'Logotipos Pulsar e Bruce Lee',
    },
    ckAutoCare: {
      tag: 'UX Design, UI Design, App e site, Arquitetura de informação',
      title: 'CK Auto Care',
      description:
        'Aplicativo e site criados para agendamento de serviços de mecânica, lavagem e estética para carros.',
      artAlt: 'Logotipo CK Auto Care',
    },
    smartly: {
      tag: 'UI Design, Design System, App mobile, IoT',
      title: 'SmartLy Brasil',
      description: 'App de automação residencial e corporativa para dispositivos inteligentes.',
      artAlt: 'Logotipo SmartLy',
    },
    sobrou: {
      tag: 'UX Research, UI Design, Teste de usabilidade, Android',
      title: 'Sobrou',
      description:
        'Um app para quem vende como renda extra saber quanto o negócio deixou no mês. Pesquisa, UI e teste com 6 pessoas.',
      artAlt:
        'Três telas do app Sobrou sobre fundo azul: Fiado, Início com R$ 188,00 que sobraram em novembro e Nova venda.',
    },
  } as Record<ProjectId, ProjectCopy>,

  about: {
    eyebrow: '// Sobre mim',
    title: 'Sites que as pessoas realmente conseguem usar.',
    paragraphs: [
      'Sou designer de UI/UX para mobile e web, moro em Curitiba e há três anos sou o único designer de uma empresa de automação residencial e IoT. Isso significa desenhar produto de ponta a ponta: do fluxo à tela, da tela ao handoff, e depois acompanhar o que foi para produção.',
      'Estudo Ciência da Computação e escolhi trabalhar com design. Passo o dia entre uma equipe de devs e um Figma, e é nesse meio que gosto de estar: entender o que dá para construir antes de decidir o que vale desenhar. Sou generalista, com gravitação natural para UI, e penso em sistema antes de pensar em tela.',
      'Acredito que uma interface que precisa ser explicada já falhou.',
    ],
    cv: 'DOWNLOAD CV',
    figmaAlt: 'Logotipo do Figma',
  },

  servicesSection: {
    eyebrow: '// Serviços',
    title: 'O que eu posso fazer por você.',
    lead: 'Desenho aplicativos e sites no Figma, da estrutura das telas ao protótipo navegável, com os arquivos organizados e prontos para quem vai desenvolver.',
  },

  services: {
    ux: {
      title: 'UX & Estrutura',
      description:
        'Pesquisa, fluxos, arquitetura das telas, wireframes e testes, para o produto fazer sentido antes de ganhar cor.',
    },
    ui: {
      title: 'UI Design no Figma',
      description:
        'Design das telas em alta fidelidade e protótipo navegável, para testar e apresentar antes de escrever qualquer código.',
    },
    designSystem: {
      title: 'Design System & Handoff',
      description:
        'Componentes, estilos e medidas organizados no Figma, para o time de desenvolvimento implementar sem adivinhar nada.',
    },
  } as Record<ServiceId, ServiceCopy>,

  faqSection: {
    eyebrow: '// FAQ',
    title: 'Suas dúvidas — minhas respostas.',
    lead: 'Aqui você encontra respostas curtas para as perguntas mais comuns sobre web design, UX/UI, projetos de site e como é trabalhar comigo.',
  },

  faq: [
    {
      question: '01. Que tipos de site você cria?',
      answer:
        'Crio sites claros e responsivos para startups, autônomos e negócios locais. O importante é uma estrutura organizada, um bom design e uma navegação que qualquer pessoa entende.',
    },
    {
      question: '02. Você consegue reformular um site que já existe?',
      answer:
        'Consigo. Analiso o que já funciona, aponto o que atrapalha e refaço estrutura, layout e conteúdo mantendo tudo o que faz sentido para o seu negócio.',
    },
    {
      question: '03. Como começo um projeto com você?',
      answer:
        'Me manda uma mensagem pelo formulário aqui embaixo contando um pouco da ideia. A gente marca uma conversa rápida e, depois disso, eu envio uma proposta com escopo, prazo e valor.',
    },
    {
      question: '04. Como funciona o seu processo de design?',
      answer:
        'Em três etapas: conversa inicial e briefing, estrutura e wireframes, design visual das telas. Você acompanha e aprova cada etapa.',
    },
    {
      question: '05. Quanto tempo leva um projeto de site?',
      answer:
        'Um site institucional costuma levar de três a seis semanas, dependendo do tamanho, da quantidade de páginas e da velocidade dos retornos e do envio dos conteúdos.',
    },
    {
      question: '06. O que você precisa antes de começarmos?',
      answer:
        'Textos, imagens e logo, se já existirem, além de uma ideia do objetivo do site e de quem são as pessoas que você quer alcançar. Se faltar alguma coisa, a gente resolve junto no caminho.',
    },
  ],

  experienceSection: {
    eyebrow: '// Experiência',
    title: 'Onde estive e o que construí.',
    lead: 'Uma linha do tempo curta dos times e projetos em que trabalhei, com o que eu entreguei na prática.',
    cta: 'Ver perfil no LinkedIn',
    educationTitle: 'Formação',
    certificate: (course: string) => `Ver o certificado de ${course}`,
  },

  experience: [
    {
      featured: true,
      period: '2025 — Atual',
      mode: 'CLT · Curitiba, PR',
      role: 'Júnior UI/UX Designer',
      company: 'SmartLy Brasil',
      description:
        'Único designer de uma empresa de automação residencial e IoT, com quatro produtos em produção: SmartLy, plataforma de automação de iluminação, painéis e climatização; HotFloor, focado em calefação por termostatos; SmartLy para Instaladores, voltado ao público técnico; e a plataforma web de gestão interna. Conduzo o ciclo de interface do início ao fim, de fluxos e wireframes até UI em alta fidelidade no Figma, protótipo navegável e handoff ao CTO e ao Tech Lead de front-end. Construí do zero o Design System do SmartLy: 97 componentes com tokens e variantes, hoje base de tudo que entra em produção. Projetei também os fluxos de assinatura e contratação e o Marketplace do HotFloor, do catálogo ao checkout.',
      tags: ['Design System', 'Tokens & Variantes', 'Fluxos de pagamento', 'Automação residencial e IoT'],
    },
    {
      period: '2024 — Atual',
      mode: 'Autônomo · Curitiba, PR',
      role: 'Freelancer — Web & Mobile',
      description:
        'Atuo em projetos independentes de interface para web e mobile, incluindo clientes na Europa. Trabalho direto com o cliente na definição do escopo e entrego telas em alta fidelidade, componentes reutilizáveis e layouts responsivos prontos para desenvolvimento.',
      tags: ['Web', 'Mobile', 'Cliente direto', 'Remoto internacional'],
    },
    {
      period: '2023 — 2025',
      mode: 'Estágio · Curitiba, PR',
      role: 'Estagiário UI/UX Designer',
      company: 'SmartLy Brasil',
      description:
        'Entrei como estagiário e assumi progressivamente a operação de design da empresa, que não tinha designer. Produzi fluxos, wireframes e interfaces em alta fidelidade para novos dispositivos e funcionalidades dos aplicativos, trabalhei no site de gestão interna e conduzi as validações internas de fluxo com o time antes de cada entrega. Foi nesse período que comecei a padronização visual que depois deu origem ao Design System.',
      tags: ['Novas funcionalidades', 'Site de gestão', 'Padronização visual', 'Validação interna'],
    },
  ] as ExperienceEntry[],

  education: [
    { course: 'Ciência da Computação — UNICURITIBA', period: '2022 — Cursando' },
    {
      course: 'Google UX Design — Coursera',
      period: '2026',
      certificate: '/certificados/google-ux-design-coursera.pdf',
    },
    {
      course: 'Neurociência Aplicada a UX — UDEMY',
      period: '2026',
      certificate: '/certificados/neurociencia-aplicada-a-ux-udemy.pdf',
    },
    {
      course: 'Arquitetura de Informação: da Pesquisa até a Entrega Final — UDEMY',
      period: '2026',
      certificate: '/certificados/arquitetura-de-informacao-udemy.pdf',
    },
    { course: 'UX Writing — ENAP', period: '2025', certificate: '/certificados/ux-writing-enap.pdf' },
    {
      course: 'Advanced UI Design — Origamid',
      period: '2023',
      certificate: '/certificados/ui-design-avancado-origamid.pdf',
    },
  ] as EducationEntry[],

  /** Bloco de contato da home: canais diretos, sem formulário. */
  contactHome: {
    eyebrow: '// Contato',
    title: 'Vamos conversar?',
    lead: 'Me chama pelo canal que preferir.',
    channels: {
      whatsapp: { label: 'WhatsApp', action: 'Chamar no WhatsApp' },
      linkedin: { label: 'LinkedIn', action: 'Abrir meu perfil' },
      email: { label: 'E-mail', action: 'Enviar um e-mail' },
    },
  },

  contact: {
    eyebrow: 'Contato',
    title: 'Pronto para o seu próximo projeto?',
    lead: 'Você tem uma ideia, um site que precisa de uma repaginada ou só algumas perguntas? Me manda uma mensagem, vou adorar ouvir você.',
    linkedinLabel: 'LinkedIn de Leonardo Rebouças',
    emailLabel: (address: string) => `Enviar e-mail para ${address}`,
    form: {
      name: { label: 'Nome', placeholder: 'Maria da Silva' },
      email: { label: 'E-mail', placeholder: 'maria@email.com.br' },
      message: { label: 'Mensagem', placeholder: 'Conte um pouco sobre o seu projeto...' },
      submit: 'Enviar mensagem',
      sending: 'Abrindo o seu aplicativo de e-mail…',
      errors: {
        name: 'Escreva o seu nome.',
        email: 'Escreva o seu e-mail.',
        emailInvalid: 'Esse e-mail não parece válido.',
        message: 'Conte um pouco sobre o seu projeto.',
      },
      mail: {
        subject: (name: string) => `Contato pelo site — ${name}`,
        nameLine: 'Nome',
        emailLine: 'E-mail',
      },
    },
  },

  /** Bloco de contato das páginas de projeto — texto diferente do da home. */
  contactProject: {
    eyebrow: '// Fale comigo',
    title: 'Quando você quiser, é só chamar.',
    lead: 'Tem um projeto em mente? Vou adorar saber mais. Me manda uma mensagem e a gente cria algo bom juntos.',
    form: {
      name: { label: 'Seu nome', placeholder: 'Maria da Silva' },
      email: { label: 'Seu e-mail', placeholder: 'maria@email.com.br' },
      message: { label: 'Sua mensagem', placeholder: 'Conte um pouco sobre o seu projeto...' },
      submit: 'Enviar',
    },
  },

  projectPage: {
    back: 'Voltar',
    category: 'Categoria',
    role: 'Função',
    year: 'Ano',
    prototype: 'Ver protótipo',
    next: 'Próximo projeto',
    view: 'Ver projeto',
    notFound: {
      title: 'Projeto não encontrado.',
      lead: 'Esse endereço não existe — talvez o link esteja errado ou o projeto tenha saído do ar.',
      back: 'Voltar para a home',
    },
  },

  projectPages: {
    bikcraft: {
      category: 'Web Design, UI',
      role: 'Designer',
      coverAlt:
        'Página inicial do site da Bikcraft, com o título “bicicletas feitas sob medida” sobre fundo preto e a foto de uma bicicleta escura à direita',
      description: [
        'Construí a interface com HTML semântico e CSS puro, usando CSS Grid para as estruturas principais e um sistema de variáveis para cores e espaçamentos. Os formulários de contato e orçamento foram feitos com validação nativa e estados de foco acessíveis, e os ícones são SVGs inline para reduzir requisições. O JavaScript cuida do menu mobile e das animações de entrada dos elementos ao rolar a página.',
      ],
    },
    pulsar: {
      category: 'Web Design, UI',
      role: 'Designer',
      coverAlt:
        'Notebook exibindo a landing page do Pulsar X2 Bruce Lee Edition, com o mouse amarelo em destaque sobre fundo escuro',
      description: [
        'Um produto de edição limitada tem uma janela curta de atenção, e uma página que fala demais dilui exatamente aquilo que o torna desejável. Para o Pulsar X2 Bruce Lee Edition, a escolha foi uma landing page enxuta, que funciona como vitrine temporária do lançamento em vez de catálogo.',
        'O desafio de design estava no encontro entre duas linguagens: o legado icônico de Bruce Lee e a estética técnica e contemporânea do gaming gear. Trabalhei com bastante respiro entre os blocos, paleta reduzida e tipografia de peso marcado, deixando que o produto e os elementos da colaboração ocupassem o primeiro plano. Cada seção da página avança um único argumento, apresentação, detalhe do design, especificação, disponibilidade, conduzindo o visitante até o call to action sem competição visual pelo caminho.',
      ],
      imageCaption: 'Projeto conceitual autoral, sem afiliação com as marcas citadas',
    },
    ckAutoCare: {
      category: 'Mobile Design, UI',
      role: 'Designer',
      coverAlt:
        'Celular segurado na mão exibindo a tela inicial do aplicativo CK Auto Care, com o título “Cuide do seu carro”',
      description: [
        'Marcar um serviço no carro costuma envolver ligação, WhatsApp e idas e vindas até acertar um horário. A proposta foi centralizar isso em um único fluxo: escolher o tipo de serviço, mecânica, lavagem ou estética, visualizar os horários disponíveis e confirmar o agendamento em poucos toques.',
        'Comecei mapeando o percurso do cliente e os pontos de atrito, e a partir daí desenhei a arquitetura de informação das duas frentes: o aplicativo, voltado ao agendamento, e o site, que reúne a vitrine dos serviços e o painel de gestão do estabelecimento. O maior desafio foi a tela de escolha de horário, já que os três tipos de serviço têm durações muito diferentes, testei algumas alternativas até chegar a um formato que deixa a disponibilidade clara sem sobrecarregar a tela.',
        'A identidade visual busca equilibrar a confiança que o setor automotivo exige com uma leitura leve e contemporânea, usando #4C4FFF como cor de destaque e hierarquia tipográfica marcada para orientar o usuário em cada etapa.',
      ],
    },
    smartly: {
      category: 'Web Design, UI',
      role: 'Designer',
      coverAlt: 'Logotipo SmartLy sobre fundo cinza claro',
      description: [
        'Design de produto do app que centraliza o controle de iluminação, calefação, sensores, painéis, cenários e integrações com assistentes de voz. Atuei como único UI/UX Designer do produto por 3 anos, responsável por toda funcionalidade nova entregue no período, do design system aos fluxos.',
      ],
    },
    sobrou: {
      category: 'UX Research, UI Design',
      role: 'Product Designer',
      coverAlt:
        'Três telas do app Sobrou sobre fundo azul: Fiado, Início com R$ 188,00 que sobraram em novembro e Nova venda.',
      description: [
        'App Android para quem vende como renda extra descobrir quanto o negócio deixou no mês, sem planilha. O projeto passou por pesquisa, definição, wireframes, alta fidelidade e dois testes de usabilidade com 6 pessoas, que derrubaram de 72 para 16 segundos o tempo para registrar um fiado pago.',
      ],
      blocks: [
        {
          label: '// O desafio',
          title: 'Vender é fácil. Saber se sobrou dinheiro, não.',
          paragraphs: [
            'A Camila vende brownies para os colegas nas horas vagas de um emprego CLT. Anotava tudo num caderno e parou quando as vendas caíram. Com o dinheiro do negócio misturado ao de casa, ela não sabia quanto tinha sobrado no mês e chegou a precisar de um empréstimo.',
            'Não é um caso isolado: 61% dos pequenos negócios pagam despesas da empresa com a conta pessoal (Sebrae). Os apps que analisei não ajudam: os de finanças pessoais não entendem vendas, e os de vendas não registram gastos.',
          ],
        },
        {
          label: '// Pesquisa',
          title: 'O concorrente real é o caderno.',
          paragraphs: [
            'Fiz uma entrevista em profundidade com uma vendedora de brownies, cruzei com dados do Sebrae e avaliei Organizze, Kyte e Mobills no papel dela. Só 1 em cada 5 pequenos negócios usa aplicativo; o resto controla no caderno, na planilha ou de cabeça.',
            'Como foi uma única entrevista, os achados indicam direções, não padrões.',
          ],
          stats: [
            { value: '61%', label: 'pagam despesas do negócio com a conta pessoal' },
            { value: '5 em 10', label: 'têm controle financeiro precário' },
            { value: '0 de 3', label: 'apps analisados mostram o lucro do negócio de forma clara' },
          ],
        },
        {
          label: '// Processo',
          title: 'Como eu cheguei nesse desenho.',
          steps: [
            {
              title: 'Pesquisa e concorrentes',
              description:
                'Uma entrevista em profundidade, dados do Sebrae e avaliação heurística de 3 apps no papel da persona.',
            },
            {
              title: 'Definição',
              description:
                'Proto-persona, jornada, perguntas “como poderíamos…”, 5 princípios de design e metas de tempo para o teste.',
            },
            {
              title: 'Ideação',
              description:
                '20 ideias priorizadas por impacto e esforço; o MVP ficou com vender, gastar, ver o que sobrou e controlar o fiado.',
            },
            {
              title: 'Wireframes e alternativas',
              description: 'Cinco fluxos em baixa fidelidade e quatro versões da tela inicial antes de escolher uma.',
            },
            {
              title: 'Teste e iteração',
              description: 'Duas rodadas com 3 pessoas cada; a primeira achou o problema, a segunda confirmou a correção.',
            },
            {
              title: 'Identidade e handoff',
              description:
                'Direção visual própria, design system em tokens, ilustrações e especificação para desenvolvimento.',
            },
          ],
        },
        {
          label: '// Teste',
          title: 'O que funcionou, e o que travou.',
          paragraphs: [
            'Na primeira rodada, 22 de 24 tarefas foram concluídas sem ajuda e a primeira venda saiu em 15 segundos (a meta era 60). O ponto fraco foi um só: registrar que alguém pagou o fiado levou 72 segundos de mediana, com nota de facilidade 4 de 7. Uma participante criou uma venda nova achando que estava registrando o pagamento.',
          ],
          images: [
            {
              key: 'resultados',
              alt: 'Gráfico de barras: receber um fiado caiu de 72 para 16 segundos e a venda rápida de 5 para 4 segundos; cartões com 22 de 24 tarefas sem ajuda, 15 s na primeira venda, 4,5 vezes mais rápido e 1 termo estranhado.',
              caption: 'Duas rodadas de teste, 3 pessoas em cada.',
            },
          ],
        },
        {
          label: '// Antes e depois',
          title: 'Uma correção, medida de novo.',
          paragraphs: [
            'Coloquei um botão “Recebi” ao lado de “Cobrar” em cada pessoa do fiado e um atalho na venda fiada para quem chega pelo caminho errado. Com 3 pessoas novas, a tarefa caiu para 16 segundos e a nota subiu para 7.',
            'Com 3 pessoas por rodada não há significância estatística, mas a mudança é grande e consistente.',
          ],
          images: [
            {
              key: 'antesDepoisFiado',
              alt: 'Antes e depois da aba Fiado e da venda fiada: depois, cada pessoa tem o botão Recebi e a venda fiada tem um link para Recebi fiado.',
              caption: 'Antes e depois: fiado.',
            },
            {
              key: 'antesDepoisInicio',
              alt: 'Antes e depois do Início e da venda rápida: depois, Recebido e Gastos têm seta e o chip mostra 1× com uma dica.',
              caption: 'Antes e depois: Início e venda rápida.',
            },
          ],
        },
        {
          label: '// Telas',
          title: 'Do primeiro uso ao fiado.',
          paragraphs: [
            '36 telas do app em alta fidelidade, incluindo perfil, edição, pagamento parcial, notificação, restauração e tema escuro, com protótipo navegável no Figma.',
          ],
          images: [
            {
              key: 'telasPrimeiroUso',
              alt: 'Cinco telas do primeiro uso: boas-vindas, Início zerado com primeiros passos, primeira venda, venda anotada e pedido para entrar com a conta Google.',
              caption: 'Primeiro uso.',
            },
            {
              key: 'telasDiaADia',
              alt: 'Cinco telas do dia a dia: Início, mês fraco, valores ocultos, venda rápida anotada e registros do mês.',
              caption: 'Dia a dia.',
            },
            {
              key: 'telasAnotar',
              alt: 'Quatro telas de anotar: nova venda, venda fiada, escolher quem comprou e novo gasto.',
              caption: 'Anotar venda e gasto.',
            },
            {
              key: 'telasFiado',
              alt: 'Quatro telas do fiado: lista de quem deve, cobrança pelo WhatsApp, escolher quem pagou e confirmar pagamento.',
              caption: 'Fiado: cobrar e receber.',
            },
            {
              key: 'telasCompletas',
              alt: 'Sete telas: perfil e ajustes, editar venda, pagamento parcial, notificação de lembrete na tela de bloqueio, restaurar registros e Início e Fiado no tema escuro.',
              caption: 'Telas novas e tema escuro.',
            },
          ],
        },
        {
          label: '// Decisões',
          title: 'Decisões que valem destacar.',
          leadIns: [
            {
              lead: 'Fiado fica fora do que sobrou.',
              rest: 'Venda fiada aparece como “a receber” e só entra no mês quando é paga. Os concorrentes somam dinheiro que ainda não está em mãos.',
            },
            {
              lead: 'Nada é obrigatório na entrada.',
              rest: 'O primeiro uso cai no Início, com sugestões opcionais; a conta Google é pedida só no terceiro registro, quando perder os dados passa a doer.',
            },
            {
              lead: 'As metas do teste viraram critério de aceite.',
              rest: 'A especificação para desenvolvimento usa os tempos medidos como limite: registrar um fiado pago em menos de 30 segundos, por exemplo.',
            },
          ],
          stats: [
            { value: '72 → 16 s', label: 'para registrar um fiado pago' },
            { value: '4,0 → 7,0', label: 'na nota de facilidade dessa tarefa' },
            { value: '15 s', label: 'para anotar a primeira venda' },
          ],
        },
        {
          label: '// Aprendizados',
          title: 'O que eu aprendi.',
          leadIns: [
            {
              lead: 'Entender não é o mesmo que conseguir fazer.',
              rest: 'O teste mostrou que as pessoas liam corretamente o que era fiado, mas travavam na hora de registrar o pagamento. Testar só a leitura teria escondido o maior problema.',
            },
            {
              lead: 'Menos participantes, mais rodadas.',
              rest: 'Duas rodadas de 3 pessoas, com uma mudança no meio, me ensinaram mais do que uma rodada de 6 teria ensinado.',
            },
            {
              lead: 'Identidade vem do produto.',
              rest: 'A melhor ideia visual saiu do que o app faz (registrar), não de uma referência de estilo.',
            },
          ],
          footnote:
            '1 entrevista em profundidade, proto-personas como hipóteses e 6 participantes de teste no total. Os números mostram direção, não validade estatística.',
        },
      ],
    },
  } as Record<ProjectId, ProjectPageCopy>,

  footer: {
    monogram: 'LR',
    name: 'Leonardo Rebouças',
  },
}

/** O dicionário em português é o contrato: qualquer outro idioma precisa ter as mesmas chaves. */
export type Dictionary = typeof pt
