export const MOCK_PROJECTS = [
  {
    id: 'pluri-iftm',
    slug: 'pluri-iftm',
    title: {
      pt: 'Pluri',
      en: 'Pluri',
    },
    subtitle: {
      pt: 'Sistema para automatizar criacao de provas e simulados no IFTM - Campus Patrocinio.',
      en: 'System that automates exam and mock-test creation at IFTM - Patrocinio Campus.',
    },
    description: {
      pt: 'O Pluri automatiza o processo completo de avaliacao no ensino medio do IFTM, desde criacao e selecao de questoes ate diagramacao, correcao ortografica, correcao pedagogica e geracao de provas finais. Atuei como bolsista pelo IFTM - Campus Patrocinio e contribui em todo o projeto, participando de diferentes etapas do fluxo de avaliacao.',
      en: 'Pluri automates the full evaluation workflow at IFTM high school level, from question authoring and selection to layouting, spelling correction, pedagogical review, and final exam generation. I worked as a scholarship student at IFTM - Patrocinio Campus and contributed across the entire project in multiple stages of the assessment workflow.',
    },
    challenge: {
      pt: 'Conectar varias etapas pedagogicas e tecnicas em um fluxo unico, mantendo qualidade e consistencia das avaliacoes para docentes.',
      en: 'Connect multiple pedagogical and technical steps into a single workflow while keeping assessment quality and consistency for teachers.',
    },
    solution: {
      pt: 'Minha principal atuacao foi nos modulos Prova e Template, que foram fundamentais para gerar as provas de fato, incluindo a producao em PDF e o pipeline com LaTeX/XeLaTeX. O projeto foi desenvolvido com metodologia SCRUM, sprints curtas e reunioes semanais, com frontend em Angular 17 e backend em Java 17 com Spring Boot, Maven e PostgreSQL.',
      en: 'My main contribution was in the Exam and Template modules, which were critical to the actual exam generation flow, including PDF output and the LaTeX/XeLaTeX pipeline. The project followed SCRUM with short sprints and weekly reviews, with Angular 17 on the frontend and Java 17 with Spring Boot, Maven, and PostgreSQL on the backend.',
    },
    stack: ['Angular', 'TypeScript', 'PrimeNG', 'Java', 'Spring', 'Maven', 'PostgreSQL', 'Hibernate'],
    role: {
      pt: 'Desenvolvedor FullStack',
      en: 'FullStack Developer',
    },
    year: '2025',
    githubUrl: '',
    showGithub: false,
    liveUrl: 'https://pluri.iftm.edu.br/',
    showLiveSite: true,
    imageUrl: '/project-covers/PluriPage.png',
    highlights: [],
  },
  {
    id: 'avaliaccess',
    slug: 'avaliaccess',
    title: {
      pt: 'AvaliAccess',
      en: 'AvaliAccess',
    },
    subtitle: {
      pt: 'Plataforma para avaliar estabelecimentos com foco em acessibilidade.',
      en: 'Web platform to rate venues focused on accessibility.',
    },
    description: {
      pt: 'Plataforma web para avaliar estabelecimentos com foco em acessibilidade, ajudando pessoas a encontrar locais mais inclusivos e adequados.',
      en: 'Web platform to evaluate venues focusing on accessibility, helping people find more inclusive and suitable places.',
    },
    challenge: {
      pt: 'Falta de informacoes claras e confiaveis sobre acessibilidade em estabelecimentos. Pessoas com necessidades especificas perdem tempo ou enfrentam barreiras por falta de dados. Precisava unir cadastro, avaliacao, busca e moderacao em um fluxo simples.',
      en: 'Lack of clear and reliable accessibility information for venues. People with specific needs waste time or face barriers due to missing data. It was necessary to combine registration, reviews, search and moderation into a simple flow.',
    },
    solution: {
      pt: 'Sistema com cadastro/autenticacao e envio de avaliacoes com nota e comentario. Upload de imagens para apoiar a avaliacao. Busca e filtros por cidade, nota e categoria. Area administrativa para moderacao de conteudo.',
      en: 'System with registration/authentication and submission of reviews with rating and comment. Image uploads to support reviews. Search and filters by city, rating and category. Administrative area for content moderation.',
    },
    stack: ['Java', 'Spring', 'React', 'TypeScript', 'Bootstrap', 'PostgreSQL', 'Maven'],
    role: {
      pt: 'Desenvolvedor FullStack',
      en: 'FullStack Developer',
    },
    year: '2025',
    githubUrl: 'https://github.com/AlexssanderCastro/Project_AvaliAccess',
    showGithub: true,
    liveUrl: '',
    showLiveSite: false,
    imageUrl: '/project-covers/AvaliAccess.png',
    highlights: [],
  },
  {
    id: 'mastercar',
    slug: 'mastercar',
    title: {
      pt: 'MasterCar',
      en: 'MasterCar',
    },
    subtitle: {
      pt: 'Sistema completo de gerenciamento de oficinas mecânicas.',
      en: 'Complete management system for auto repair shops.',
    },
    description: {
      pt: 'MasterCar é um sistema moderno e completo para digitalizar o controle de agendamentos, orçamentos, ordens de serviço e gestão de estoque em oficinas mecânicas, integrando painéis dedicados para clientes, mecânicos e gerentes.',
      en: 'MasterCar is a comprehensive modern system to digitize appointment management, price quoting, work orders, and inventory control in auto repair shops, integrating dedicated dashboards for clients, mechanics, and managers.',
    },
    challenge: {
      pt: 'Oficinas mecânicas enfrentam dificuldades no controle de agendamentos, orçamentos e ordens de serviço em papel. Era necessário unificar a gestão de clientes, veículos, serviços e estoque em uma única plataforma segura com controle de acesso por perfil.',
      en: 'Auto repair shops struggle with paper-based appointment, quote, and work order management. It was necessary to unify client management, vehicles, services, and inventory into a single secure platform with role-based access control.',
    },
    solution: {
      pt: 'Desenvolvi uma plataforma fullstack com autenticação JWT, RBAC (Role-Based Access Control) e três painéis especializados: Cliente (agendamentos e histórico), Mecânico (ordens de serviço) e Gerente (administração total). Backend em Java/Spring Boot com JPA/Hibernate, frontend em React/TypeScript com Context API para estado global.',
      en: 'I developed a fullstack platform with JWT authentication, RBAC, and three specialized dashboards: Client (appointments and history), Mechanic (work orders), and Manager (full administration). Backend in Java/Spring Boot with JPA/Hibernate, frontend in React/TypeScript with Context API for global state.',
    },
    stack: ['Java', 'Spring', 'React', 'TypeScript', 'Bootstrap', 'PostgreSQL', 'Maven'],
    role: {
      pt: 'Desenvolvedor FullStack',
      en: 'FullStack Developer',
    },
    year: '2025',
    githubUrl: 'https://github.com/AlexssanderCastro/Project_mec',
    showGithub: true,
    liveUrl: '',
    showLiveSite: false,
    imageUrl: '/project-covers/MasterCar.png',
    highlights: [],
  },
];

