// Conteúdo editorial do portfólio em português e inglês.
// Cada texto traduzível usa L(português, inglês); getContent(idioma) devolve só o idioma pedido.
// Datas completas usam AAAA-MM-DD.
const L = (pt, en) => ({ pt, en });
const isText = (value) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === 2 && 'pt' in value && 'en' in value;
function localize(value, lang) {
  if (isText(value)) return value[lang];
  if (Array.isArray(value)) return value.map((item) => localize(item, lang));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)]));
  }
  return value;
}

export const languages = ['pt', 'en'];
const account = 'Rafael-Tunes-Mathiensen';
const github = 'https://github.com/' + account;

const profile = {
  name: 'Rafael Tunes Mathiensen',
  availability: L('disponível para vagas júnior e estágio', 'open to junior and internship roles'),
  role: L(
    'Desenvolvedor júnior · Análise e Desenvolvimento de Sistemas na Fatec',
    'Junior developer · Systems Analysis and Development at Fatec',
  ),
  tagline: L(
    'Primeiro, entendo o problema. Depois, escrevo o código.',
    'First, I understand the problem. Then, I write the code.',
  ),
  location: L('Araras – SP, Brasil', 'Araras, SP, Brazil'),
  specialties: L(
    ['Desenvolvimento de sistemas', 'Python e Django', 'Delphi', 'Modelagem de dados'],
    ['Systems development', 'Python and Django', 'Delphi', 'Data modeling'],
  ),
  whatsappMessage: L(
    'Olá, Rafael! Vi seu portfólio e gostaria de conversar sobre uma oportunidade.',
    'Hi, Rafael! I saw your portfolio and would like to talk about an opportunity.',
  ),
  email: 'rafaelmathiensen@gmail.com',
  emailInstitutional: 'rafael.mathiensen@aluno.cps.sp.gov.br',
  whatsapp: '5519996447308',
  github,
  linkedin: 'https://www.linkedin.com/in/rafael-tunes-mathiensen/',
  instagram: 'https://www.instagram.com/rafa.tunes/',
  socialActions: [
    { key: 'whatsapp', name: 'WhatsApp', action: L('Iniciar conversa', 'Start a chat'), icon: 'assets/redes/whatsapp.svg' },
    { key: 'linkedin', name: 'LinkedIn', action: L('Ver perfil profissional', 'View professional profile'), icon: 'assets/redes/linkedin.svg' },
    { key: 'github', name: 'GitHub', action: L('Explorar repositórios', 'Browse repositories'), icon: 'assets/tecnologias/github.svg' },
    { key: 'instagram', name: 'Instagram', action: L('Abrir perfil', 'Open profile'), icon: 'assets/redes/instagram.svg' },
  ],
  cv: {
    pdf: L('curriculo/Rafael-Tunes-Mathiensen-Curriculo.pdf', 'curriculo/Rafael-Tunes-Mathiensen-Resume.pdf'),
    page: L('curriculo/', 'curriculo/en.html'),
  },
  photo: 'assets/fotos/rafael.webp',
  bio: L(
    'Sou desenvolvedor júnior e estudo Análise e Desenvolvimento de Sistemas na Fatec. Passei um ano estagiando com sistemas desktop em Delphi e, no TCC, desenvolvi o front-end, boa parte do back-end e o banco de dados de uma plataforma web em Django.',
    'I am a junior developer studying Systems Analysis and Development at Fatec. I spent a year as an intern working on Delphi desktop systems and, in my capstone project, I built the front end, a large part of the back end and the database of a Django web platform.',
  ),
  approach: L(
    'Gosto de entender o problema antes de programar. Quando estudo uma tecnologia, testo soluções diferentes, anoto o que aprendi e comparo minhas escolhas com as de quem estuda comigo.',
    'I like to understand the problem before writing code. When I study a technology, I try different solutions, write down what I learned and compare my choices with those of the people I study with.',
  ),
  objective: L(
    'Procuro uma vaga de desenvolvedor júnior ou de estágio em desenvolvimento de software, onde eu possa aplicar o que já construí e aprender com uma equipe.',
    'I am looking for a junior developer or software development internship role where I can apply what I have built and learn from a team.',
  ),
  school: 'Fatec',
  degree: L('Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development'),
  schoolDescription: L(
    'Graduação tecnológica na rede pública de ensino superior de São Paulo, com formação técnica e prática.',
    'Associate degree from the São Paulo state public higher education network, with a technical, hands-on focus.',
  ),
  semester: '', // TODO: confirmar semestre atual e previsão de conclusão.
};

// TODO: informar mês e ano de início e de término do estágio na Soma Soluções.
// Cada experiência aparece como um arquivo no editor da seção. O código usa as classes de destaque
// k (palavra-chave), t (tipo), f (função), s (texto) e c (comentário).
const experience = [
  {
    role: L('Estágio em desenvolvimento de software', 'Software development intern'),
    org: 'Soma Soluções',
    file: 'soma-solucoes.pas',
    language: 'Object Pascal',
    badge: { label: 'PAS', color: '#d1312b' },
    tag: L('1 ano', '1 year'),
    code: L([
      '<span class="k">unit</span> Estagio; <span class="c">{ Soma Soluções · 1 ano }</span>',
      '',
      '<span class="k">type</span>',
      '  <span class="t">TEstagio</span> = <span class="k">record</span>',
      '    Cargo: <span class="t">string</span>;  <span class="c">// Estágio em desenvolvimento de software</span>',
      '    Stack: <span class="k">array of</span> <span class="t">string</span>;  <span class="c">// Delphi, Object Pascal, PL/SQL Developer, Fork</span>',
      '  <span class="k">end</span>;',
      '',
      '<span class="k">procedure</span> <span class="f">Responsabilidades</span>;',
      '<span class="k">begin</span>',
      '  <span class="f">ImplementarFuncionalidades</span>;  <span class="c">// novas funcionalidades e alterações</span>',
      '  <span class="f">CorrigirErros</span>;               <span class="c">// manutenção de código existente</span>',
      '  <span class="f">TrabalharComBanco</span>;           <span class="c">// PL/SQL Developer</span>',
      '<span class="k">end</span>;',
    ], [
      '<span class="k">unit</span> Internship; <span class="c">{ Soma Soluções · 1 year }</span>',
      '',
      '<span class="k">type</span>',
      '  <span class="t">TInternship</span> = <span class="k">record</span>',
      '    Role: <span class="t">string</span>;  <span class="c">// Software development intern</span>',
      '    Stack: <span class="k">array of</span> <span class="t">string</span>;  <span class="c">// Delphi, Object Pascal, PL/SQL Developer, Fork</span>',
      '  <span class="k">end</span>;',
      '',
      '<span class="k">procedure</span> <span class="f">Responsibilities</span>;',
      '<span class="k">begin</span>',
      '  <span class="f">BuildFeatures</span>;     <span class="c">// new features and changes</span>',
      '  <span class="f">FixBugs</span>;           <span class="c">// maintaining existing code</span>',
      '  <span class="f">WorkWithDatabase</span>;  <span class="c">// PL/SQL Developer</span>',
      '<span class="k">end</span>;',
    ]),
    period: L('1 ano', '1 year'),
    summary: L('Desenvolvimento e manutenção de sistemas desktop em Delphi.', 'Building and maintaining Delphi desktop systems.'),
    points: [
      L('Implementação de novas funcionalidades e alterações nos sistemas.', 'Built new features and changes to the systems.'),
      L(
        'Correção de erros e manutenção de código existente, conforme as demandas da equipe.',
        'Fixed bugs and maintained existing code according to the team’s requests.',
      ),
      L('Trabalho com o banco de dados pelo PL/SQL Developer.', 'Database work using PL/SQL Developer.'),
    ],
    stack: ['Delphi', 'Object Pascal', 'PL/SQL Developer', L('Aplicações desktop', 'Desktop applications')],
  },
  {
    role: L('Desenvolvimento full stack', 'Full stack development'),
    org: L('TCC BidXchange', 'BidXchange capstone'),
    file: 'bidxchange.py',
    language: 'Python',
    badge: { label: 'PY', color: '#3572a5' },
    tag: L('TCC', 'Capstone'),
    code: L([
      '<span class="k">class</span> <span class="t">BidXchange</span>(<span class="t">TCC</span>):',
      '    <span class="s">"""Leilão reverso para escolas · projeto em dupla"""</span>',
      '',
      '    stack = [<span class="s">"Python"</span>, <span class="s">"Django"</span>, <span class="s">"PostgreSQL"</span>, <span class="s">"Channels"</span>, <span class="s">"Redis"</span>]',
      '',
      '    <span class="k">def</span> <span class="f">minha_participacao</span>(self):',
      '        <span class="k">return</span> [',
      '            <span class="s">"front-end inteiro"</span>,',
      '            <span class="s">"boa parte do back-end"</span>,',
      '            <span class="s">"modelagem do banco de dados"</span>,',
      '        ]',
    ], [
      '<span class="k">class</span> <span class="t">BidXchange</span>(<span class="t">Capstone</span>):',
      '    <span class="s">"""Reverse auctions for schools · built by a team of two"""</span>',
      '',
      '    stack = [<span class="s">"Python"</span>, <span class="s">"Django"</span>, <span class="s">"PostgreSQL"</span>, <span class="s">"Channels"</span>, <span class="s">"Redis"</span>]',
      '',
      '    <span class="k">def</span> <span class="f">my_role</span>(self):',
      '        <span class="k">return</span> [',
      '            <span class="s">"entire front end"</span>,',
      '            <span class="s">"large part of the back end"</span>,',
      '            <span class="s">"database design"</span>,',
      '        ]',
    ]),
    period: L('Projeto acadêmico', 'Academic project'),
    summary: L(
      'Plataforma web de leilão reverso em Python e Django, desenvolvida em dupla.',
      'Reverse auction web platform in Python and Django, built by a team of two.',
    ),
    points: [
      L('Todo o front-end, com templates Django, Sass, Bootstrap e JavaScript.', 'The entire front end, with Django templates, Sass, Bootstrap and JavaScript.'),
      L('Boa parte do back-end em Django.', 'A large part of the Django back end.'),
      L('Modelagem do banco de dados em PostgreSQL.', 'Database design in PostgreSQL.'),
    ],
    stack: ['Python', 'Django', 'PostgreSQL'],
    link: [L('Ver estudo de caso', 'View case study'), '#bidxchange'],
  },
  {
    role: L('Recreador de festas', 'Party entertainer'),
    org: L('Autônomo', 'Freelance'),
    file: L('recreacao.md', 'party-entertainer.md'),
    language: 'Markdown',
    badge: { label: 'MD', color: '#6b6f68' },
    tag: L('1 ano', '1 year'),
    code: L([
      '<span class="k">#</span> <span class="t">Recreador de festas</span>',
      '<span class="c">Autônomo · 1 ano</span>',
      '',
      '<span class="k">-</span> Atendimento ao público',
      '<span class="k">-</span> Organização de atividades',
      '<span class="k">-</span> Trabalho em equipe',
    ], [
      '<span class="k">#</span> <span class="t">Party entertainer</span>',
      '<span class="c">Freelance · 1 year</span>',
      '',
      '<span class="k">-</span> Customer service',
      '<span class="k">-</span> Activity planning',
      '<span class="k">-</span> Teamwork',
    ]),
    period: L('1 ano', '1 year'),
    summary: L(
      'Atendimento ao público, organização de atividades e trabalho em equipe.',
      'Customer service, activity planning and teamwork.',
    ),
  },
];

const skills = {
  groups: [
    [L('Linguagens', 'Languages'), ['Python', 'Object Pascal', 'Java', 'C++', 'JavaScript', 'SQL']],
    ['Web', ['Django', 'HTML5', 'CSS3', 'Sass', 'Bootstrap', 'Django Channels']],
    [L('Dados', 'Data'), ['PostgreSQL', 'MySQL', 'Redis', L('Modelagem de dados', 'Data modeling'),
      L('Administração de bancos de dados', 'Database administration')]],
    [L('Ferramentas', 'Tools'), ['Delphi', 'PL/SQL Developer', 'Fork', 'Git', 'GitHub', 'Vercel']],
  ],
  // Onde cada tecnologia já foi usada na prática.
  usage: {
    soma: {
      short: L('Estágio', 'Internship'),
      label: L('usado no estágio', 'used in the internship'),
      items: ['Object Pascal', 'SQL', L('Administração de bancos de dados', 'Database administration'),
        'Delphi', 'PL/SQL Developer', 'Fork', 'Git'],
    },
    tcc: {
      short: 'BidXchange',
      label: L('usado no BidXchange', 'used in BidXchange'),
      items: ['Python', 'JavaScript', 'Django', 'HTML5', 'CSS3', 'Sass', 'Bootstrap', 'Django Channels',
        'PostgreSQL', 'Redis', L('Modelagem de dados', 'Data modeling'), 'Git', 'GitHub', 'Vercel'],
    },
  },
  // As chaves correspondem aos nomes acima.
  logos: {
    Java: 'java', 'C++': 'cplusplus', Delphi: 'delphi', Python: 'python', JavaScript: 'javascript',
    HTML5: 'html5', CSS3: 'css3', Sass: 'sass', Bootstrap: 'bootstrap', Django: 'django',
    PostgreSQL: 'postgresql', MySQL: 'mysql', Redis: 'redis', Git: 'git', GitHub: 'github', Vercel: 'vercel',
    // Ícones extraídos dos próprios programas instalados.
    Fork: 'fork.png', 'PL/SQL Developer': 'plsqldeveloper.png',
    // Django Channels usa a marca do Django. Os demais não têm logotipo oficial e usam ícones próprios.
    'Django Channels': 'django', SQL: 'sql', 'Object Pascal': 'objectpascal',
    'Modelagem de dados': 'modelagem', 'Data modeling': 'modelagem',
    'Administração de bancos de dados': 'admin-bd', 'Database administration': 'admin-bd',
  },
};

const tcc = {
  name: 'BidXchange',
  pitch: L('Leilão reverso para escolas', 'Reverse auctions for schools'),
  live: 'https://bidxchange.vercel.app/',
  preview: {
    logo: 'assets/bidxchange/marca.webp',
    desktop: 'assets/bidxchange/desktop.webp',
    mobile: 'assets/bidxchange/mobile.webp',
    desktopAlt: L(
      'Página inicial do BidXchange no desktop, com a apresentação da plataforma de cotações.',
      'BidXchange home page on desktop, introducing the quotation platform.',
    ),
    mobileAlt: L('A mesma página do BidXchange na tela de um celular.', 'The same BidXchange page on a phone screen.'),
  },
  overview: L(
    'A escola publica o que precisa comprar. Os fornecedores enviam propostas e a equipe compara preços, prazos e condições antes de negociar.',
    'The school posts what it needs to buy. Suppliers send proposals and the team compares prices, lead times and terms before negotiating.',
  ),
  authors: L('Rafael Tunes Mathiensen e Matheus Henrique Vitalino', 'Rafael Tunes Mathiensen and Matheus Henrique Vitalino'),
  role: [
    L('Todo o front-end: templates Django, Sass, Bootstrap e JavaScript.', 'The entire front end: Django templates, Sass, Bootstrap and JavaScript.'),
    L('Boa parte do back-end em Django.', 'A large part of the Django back end.'),
    L('Modelagem do banco de dados em PostgreSQL.', 'Database design in PostgreSQL.'),
  ],
  architecture: L(
    'O Django entrega as páginas no servidor. O app accounts cuida do cadastro e da autenticação. O app bidxchange concentra cotações, propostas, conversas, notificações e auditoria. Django Channels e Redis levam o chat e as notificações em tempo real.',
    'Django renders the pages on the server. The accounts app handles sign-up and authentication. The bidxchange app holds quotes, proposals, conversations, notifications and audit logs. Django Channels and Redis power real-time chat and notifications.',
  ),
  code: github + '/BidXchange',
  docs: github + '/BidXchange-Documentacao',
  steps: [
    [L('Publicar', 'Post'), L('A instituição publica uma cotação com suas necessidades e condições.', 'The school posts a quote request with its needs and terms.')],
    [L('Propor', 'Propose'), L('Fornecedores consultam a oportunidade e enviam ou atualizam suas propostas.', 'Suppliers review the opportunity and send or update their proposals.')],
    [
      L('Comparar', 'Compare'),
      L(
        'A equipe compara preço, prazo e condições. Uma votação interna pode apoiar a decisão.',
        'The team compares price, lead time and terms. An internal vote can support the decision.',
      ),
    ],
    [L('Negociar', 'Negotiate'), L('A instituição seleciona a proposta e continua a negociação em um chat privado.', 'The school picks a proposal and continues the negotiation in a private chat.')],
  ],
  flow: {
    label: L('Demonstração do fluxo', 'Flow demo'),
    scenes: L(
      ['Publicação da cotação', 'Envio de propostas', 'Comparação das ofertas', 'Negociação em chat privado'],
      ['Posting the quote request', 'Sending proposals', 'Comparing offers', 'Negotiating in a private chat'],
    ),
    illustration: {
      quote: L('Cotação', 'Quote'), proposal: L('Proposta', 'Proposal'), price: L('Preço', 'Price'),
      term: L('Prazo', 'Lead time'), terms: L('Condições', 'Terms'), vote: L('Votação opcional', 'Optional vote'),
      chat: L('Chat privado', 'Private chat'),
    },
  },
  audiences: L(
    {
      Instituições: [
        'Gestão de cotações, equipe e permissões',
        'Comparação e seleção de propostas',
        'Fornecedores favoritos, votações internas e avaliações',
      ],
      Fornecedores: [
        'Consulta de oportunidades abertas',
        'Envio e atualização de propostas',
        'Acompanhamento de negociações e resultados',
      ],
      Compartilhado: [
        'Cadastro e autenticação por e-mail',
        'Notificações, histórico e auditoria',
        'Chat privado após a seleção da proposta',
        'Relatórios internos para contas autorizadas',
      ],
    },
    {
      Schools: [
        'Quote, team and permission management',
        'Proposal comparison and selection',
        'Favorite suppliers, internal votes and reviews',
      ],
      Suppliers: [
        'Browse open opportunities',
        'Send and update proposals',
        'Follow negotiations and results',
      ],
      Shared: [
        'Email sign-up and authentication',
        'Notifications, history and audit logs',
        'Private chat after a proposal is selected',
        'Internal reports for authorized accounts',
      ],
    },
  ),
  roleHeadlines: L(
    {
      Instituições: 'Qual oferta atende à nossa cotação?',
      Fornecedores: 'Em quais cotações posso participar?',
      Compartilhado: 'Onde ficou registrada a negociação?',
    },
    {
      Schools: 'Which offer meets our request?',
      Suppliers: 'Which quotes can I bid on?',
      Shared: 'Where is the negotiation on record?',
    },
  ),
  tech: [
    'Python 3.12–3.14',
    'Django 6.1',
    'PostgreSQL 18',
    'Django Channels',
    'Redis',
    'HTML',
    'Sass',
    'Bootstrap 5.3',
    'JavaScript',
    'Vercel',
  ],
};

const projects = [
  {
    name: 'Site Pizzaria',
    repo: 'Site-Pizzaria',
    url: github + '/Site-Pizzaria',
    live: 'https://rafael-tunes-mathiensen.github.io/Site-Pizzaria/',
    language: 'HTML · CSS · JavaScript',
    subject: L('Landing page', 'Landing page'),
    art: 'pizza',
    description: L(
      'Landing page responsiva para pizzarias artesanais, inspirada em caixas de pizza kraft. Tem pedido online, contato pelo WhatsApp, horário de funcionamento em tempo real e SEO técnico.',
      'Responsive landing page for artisan pizzerias, inspired by kraft pizza boxes. It has online ordering, WhatsApp contact, live opening hours and technical SEO.',
    ),
  },
  {
    name: 'Warden’s Call',
    repo: 'Wardens-Call',
    url: github + '/Wardens-Call',
    language: 'Python',
    subject: L('RPG tático', 'Tactical RPG'),
    art: 'sword',
    description: L(
      'RPG por turnos em Python e Rich. Até três pessoas jogam no mesmo terminal, escolhem classes, enfrentam monstros e criam equipamentos.',
      'Turn-based RPG in Python and Rich. Up to three people play in the same terminal, choose classes, fight monsters and craft gear.',
    ),
  },
];

// A participação pessoal em cada encontro da programação ainda precisa ser confirmada.
const mentorship = L('Mentoria', 'Mentorship');
const events = [
  {
    category: mentorship,
    org: 'Dev&Co',
    title: L('Da software house ao primeiro layout', 'From software house to first layout'),
    date: L('Ciclo de 10 encontros', '10-session program'),
    body: L(
      'Alunos de DS e Administração simularam empresas, dividiram funções e prepararam entrevistas, requisitos e relatórios. O ciclo incluiu Git Flow (20/05/2025), uma dinâmica ágil e um desafio no Figma.',
      'Software development and business students simulated companies, split roles and prepared interviews, requirements and reports. The program included Git Flow (May 20, 2025), an agile exercise and a Figma challenge.',
    ),
  },
  {
    category: mentorship,
    org: 'TEBE',
    title: L('Sensores, dados e manutenção preditiva', 'Sensors, data and predictive maintenance'),
    date: L('Ciclo de 3 encontros', '3-session program'),
    body: L(
      'Um sensor no ar-condicionado mostrou como os dados chegam à plataforma da TEBE. A empresa apresentou suas APIs e propôs um projeto em dupla.',
      'A sensor on an air conditioner showed how data reaches the TEBE platform. The company presented its APIs and proposed a pair project.',
    ),
  },
  {
    category: L('Palestra', 'Talk'),
    org: '',
    title: L('O mercado para quem está começando', 'The job market for newcomers'),
    date: L('21/05', 'May 21'),
    body: L(
      'A palestra discutiu como as mudanças no mercado afetam quem procura o primeiro emprego e por que saber se comunicar, colaborar e se adaptar faz diferença.',
      'The talk discussed how market changes affect people looking for their first job and why communication, collaboration and adaptability matter.',
    ),
  },
  {
    category: L('Monitoria', 'Study session'),
    org: '',
    title: L('Metodologias ágeis na prática', 'Agile methods in practice'),
    date: L('28/05', 'May 28'),
    body: L(
      'O grupo praticou como explicar requisitos e dividir tarefas dentro do tempo disponível.',
      'The group practiced explaining requirements and splitting tasks within the available time.',
    ),
  },
  {
    category: L('Visita', 'Visit'),
    org: 'IBM · Fundação Iochpe',
    title: L('Por dentro das profissões de tecnologia', 'Inside tech careers'),
    date: '',
    body: L(
      'Com o apoio da Fundação Iochpe, a turma visitou a IBM para conhecer o espaço, as operações e quem trabalha lá.',
      'With support from Fundação Iochpe, the class visited IBM to see the space, the operations and the people who work there.',
    ),
  },
  {
    category: mentorship,
    org: 'Fundação Iochpe · Formare',
    title: L('Habilidades emocionais', 'Emotional skills'),
    date: L('04/09', 'Sep 4'),
    body: L(
      'A atividade em trio propunha mediar conflitos e retomar a conversa depois de uma interrupção.',
      'The trio activity focused on mediating conflicts and resuming a conversation after an interruption.',
    ),
  },
];
// TODO: confirmar ano/local/palestrante da palestra; datas de TEBE (04/09 e 18/09).
// TODO: confirmar participação no Formare e nos encontros da Dev&Co; conferir duplicidade da dinâmica de 28/05.
// TODO: visita à IBM — fonte registra 22/09/2024 no cabeçalho e 22 de novembro no relato.
const gallery = [
  ['palco', L('Auditório com três convidados no palco e um slide sobre o início da carreira.', 'Auditorium with three guests on stage and a slide about starting a career.')],
  ['visita', L('Turma reunida para uma foto de grupo diante de um letreiro da IBM.', 'Class gathered for a group photo in front of an IBM sign.')],
  ['encontro', L('Grupo de estudantes reunido em uma sala com uma apresentação projetada.', 'Group of students in a room with a projected presentation.')],
  ['plateia', L('Estudantes sentados lado a lado na plateia de um auditório.', 'Students seated side by side in an auditorium.')],
].map(([file, alt]) => ({
  src: 'assets/fotos/' + file + '.webp',
  thumb: 'assets/fotos/miniaturas/' + file + '.webp',
  alt,
}));

// Em português, os títulos seguem o nome oficial de cada certificado.
const certificates = [
  {
    id: 'cisco',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '2026-11-17',
    hours: null,
    pdf: true,
    verify: 'https://www.credly.com/badges/231c2a27-c868-46d8-8501-9db7e41e702b',
  },
  {
    id: 'python',
    title: L('Jornada Python', 'Jornada Python (Python fundamentals)'),
    issuer: 'Hashtag Treinamentos',
    date: '2026-03-05',
    hours: 8,
  },
  {
    id: 'poo',
    title: L('Fundamentos de Orientação a Objetos', 'Object-Oriented Programming Fundamentals'),
    issuer: 'PUCRS · TIC em Trilhas',
    date: '2025-11-23',
    hours: 24,
    city: 'Porto Alegre',
  },
  {
    id: 'react',
    title: L('Introdução a React.js', 'Introduction to React.js'),
    issuer: 'Venturus · TIC em Trilhas',
    date: '2025-04-09',
    hours: 30,
    city: 'Campinas',
    pdf: true,
    verify:
      'https://ticemtrilhas.org.br/certificate-validation?code=93aa0e56-6c3c-4df8-a82e-c479a29620b6',
  },
].map((cert) => ({
  ...cert,
  preview: 'assets/certificados/' + cert.id + '-mini.webp',
  image: 'assets/certificados/' + cert.id + '.webp',
  original: cert.pdf ? 'assets/certificados/' + cert.id + '.pdf' : '',
}));
// TODO: URLs de validação de POO e Python, se disponíveis. O original da Cisco preserva o QR.
const hobbies = [
  [L('Jogos', 'Games'), 'game'],
  [L('Animes', 'Anime'), 'anime'],
  [L('Desenhar', 'Drawing'), 'pen'],
  [L('Desenvolvimento de jogos', 'Game development'), 'code'],
  [L('Academia', 'Gym'), 'weight'],
  [L('Leitura', 'Reading'), 'book'],
  [L('Esportes', 'Sports'), 'ball'],
  [L('Séries e filmes', 'TV shows and movies'), 'film'],
];

// Comandos do terminal do Sobre. Os nomes também mudam com o idioma.
function terminalCommands(lang, p, hobbyList) {
  const whatsapp = 'https://wa.me/' + p.whatsapp + '?text=' + encodeURIComponent(p.whatsappMessage);
  const contactLines = [
    [p.email, 'mailto:' + p.email],
    [p.emailInstitutional, 'mailto:' + p.emailInstitutional],
    ...p.socialActions.map(({ key, name }) => [name, key === 'whatsapp' ? whatsapp : p[key]]),
  ];
  const hobbyLine = hobbyList.map(([name]) => name).join(', ') + '.';
  if (lang === 'en') {
    return {
      help: { description: 'Lists the available commands.' },
      about: {
        description: 'Who I am and where I come from.',
        lines: [
          p.name + ' · Araras, Brazil',
          'I was born in Araras, but lived on my family’s small farm in Cascalho until I was 8.',
          'I have a sister four years older than me and two dogs, Cacau and Tigrão.',
          'I am curious and enjoy learning new things.',
          p.approach,
        ],
      },
      goal: { description: 'The opportunity I am looking for.', lines: [p.objective] },
      education: {
        description: 'My path through school.',
        lines: [
          'I studied at INSA until 5th grade and at Anglo until 9th grade.',
          p.degree + ' at ' + p.school + '.',
          p.schoolDescription,
        ],
      },
      experience: {
        description: 'Jobs, projects and experiences.',
        lines: [
          '• One-year internship at Soma Soluções, developing in Delphi.',
          ['• BidXchange capstone: front end, back end and database', '#bidxchange'],
          '• Freelance party entertainer for one year.',
          ['• Mentorships, talks and technical visits', '#mentorias'],
        ],
      },
      skills: {
        description: 'Technologies and tools I use.',
        lines: [
          'Languages · Python, Object Pascal, Java, C++, JavaScript and SQL.',
          'Web · Django, Django Channels, HTML5, CSS3, Sass and Bootstrap.',
          'Data · PostgreSQL, MySQL, Redis, data modeling and database administration.',
          'Tools · Delphi, PL/SQL Developer, Fork, Git, GitHub and Vercel.',
        ],
      },
      resume: { description: 'Opens my resume as a PDF.', lines: [['Download resume (PDF)', p.cv.pdf]] },
      hobbies: { description: 'What I do away from code.', lines: [hobbyLine] },
      clear: { description: 'Clears the screen.' },
      'sudo hire rafael': {
        hidden: true,
        lines: ['Permission granted. The next step is to schedule a conversation.', ...contactLines],
      },
    };
  }
  return {
    help: { description: 'Lista os comandos disponíveis.' },
    sobre: {
      description: 'Quem sou e de onde venho.',
      lines: [
        p.name + ' · Araras',
        'Nasci em Araras, porém vivi até os 8 anos na chácara da minha família, em Cascalho.',
        'Tenho uma irmã quatro anos mais velha e dois cachorros, Cacau e Tigrão.',
        'Sou curioso e gosto de aprender coisas novas.',
        p.approach,
      ],
    },
    objetivo: { description: 'Que oportunidade estou buscando.', lines: [p.objective] },
    formacao: {
      description: 'Minha trajetória nos estudos.',
      lines: [
        'Estudei no INSA até o 5º ano e no Anglo até o 9º ano.',
        // TODO: preencher a etapa de ingresso mencionada como "no primeiro".
        p.degree + ' na ' + p.school + '.',
        p.schoolDescription,
      ],
    },
    experiencias: {
      description: 'Trabalhos, projetos e vivências.',
      lines: [
        '• Estágio de um ano na Soma Soluções, com desenvolvimento em Delphi.',
        ['• TCC BidXchange: front-end, back-end e banco de dados', '#bidxchange'],
        '• Recreador de festas freelancer por um ano.',
        ['• Mentorias, palestras e visitas técnicas', '#mentorias'],
      ],
    },
    skills: {
      description: 'Tecnologias e ferramentas que uso.',
      lines: [
        'Linguagens · Python, Object Pascal, Java, C++, JavaScript e SQL.',
        'Web · Django, Django Channels, HTML5, CSS3, Sass e Bootstrap.',
        'Dados · PostgreSQL, MySQL, Redis, modelagem e administração de bancos.',
        'Ferramentas · Delphi, PL/SQL Developer, Fork, Git, GitHub e Vercel.',
      ],
    },
    curriculo: { description: 'Abre o currículo em PDF.', lines: [['Baixar currículo (PDF)', p.cv.pdf]] },
    hobbies: { description: 'O que faço fora do código.', lines: [hobbyLine] },
    clear: { description: 'Limpa a tela.' },
    'sudo contratar rafael': {
      hidden: true,
      lines: ['Permissão concedida. A próxima etapa é marcar uma conversa.', ...contactLines],
    },
  };
}

// Textos de interface. {n}, {total}, {title} e {issuer} são preenchidos no momento do uso.
const ui = {
  locale: L('pt-BR', 'en-US'),
  htmlLang: L('pt-BR', 'en'),
  title: L('Rafael Tunes Mathiensen — Desenvolvedor júnior', 'Rafael Tunes Mathiensen — Junior developer'),
  description: L(
    'Rafael Tunes Mathiensen, desenvolvedor júnior com experiência em Delphi, Python e Django. Conheça o BidXchange, a experiência profissional e o currículo.',
    'Rafael Tunes Mathiensen, junior developer with experience in Delphi, Python and Django. See BidXchange, his work experience and resume.',
  ),
  // Textos fixos do index.html, ligados pelos atributos data-i18n e data-i18n-label.
  static: {
    skip: L('Pular para o conteúdo', 'Skip to content'),
    home: L('Rafael Tunes Mathiensen, início', 'Rafael Tunes Mathiensen, home'),
    mainNav: L('Navegação principal', 'Main navigation'),
    'nav.sobre': L('Sobre', 'About'),
    'nav.experiencia': L('Experiência', 'Experience'),
    'nav.bidxchange': 'BidXchange',
    'nav.projetos': L('Projetos', 'Projects'),
    'nav.skills': L('Tecnologias', 'Skills'),
    'nav.formacao': L('Formação', 'Education'),
    'nav.contato': L('Contato', 'Contact'),
    command: L('Abrir navegação rápida (Control K)', 'Open quick navigation (Control K)'),
    ctaProjects: L('Ver projetos', 'View projects'),
    ctaResume: L('Baixar currículo', 'Download resume'),
    sceneLinks: L('Atalhos da bancada', 'Desk shortcuts'),
    explore: L('Percorrer portfólio', 'Explore the portfolio'),
    contactEyebrow: L('› vamos conversar', '› let’s talk'),
    contactTitle: L('Entre em contato', 'Get in touch'),
    contactIntro: L(
      'Projetos, vagas ou só um oi. Respondo o mais rápido que puder.',
      'Projects, job openings or just a hello. I reply as soon as I can.',
    ),
    backToTop: L('Voltar ao topo ↑', 'Back to top ↑'),
    paletteTitle: L('Navegar pelo portfólio', 'Browse the portfolio'),
    paletteClose: L('Fechar navegação', 'Close navigation'),
    paletteSearch: L('Buscar seção', 'Search sections'),
    paletteResults: L('Resultados', 'Results'),
    paletteEmpty: L('Nenhuma seção encontrada.', 'No section found.'),
  },
  header: {
    themeToLight: L('Ativar tema claro', 'Switch to light theme'),
    themeToDark: L('Ativar tema escuro', 'Switch to dark theme'),
    menuOpen: L('Abrir menu', 'Open menu'),
    menuClose: L('Fechar menu', 'Close menu'),
    language: L('Switch to English', 'Mudar para português'),
    languageDone: L('Idioma alterado para português.', 'Language changed to English.'),
  },
  destinations: [
    ['inicio', L('Início', 'Home')],
    ['sobre', L('Sobre', 'About')],
    ['experiencia', L('Experiência', 'Experience')],
    ['bidxchange', L('TCC BidXchange', 'BidXchange capstone')],
    ['projetos', L('Projetos', 'Projects')],
    ['skills', L('Tecnologias', 'Skills')],
    ['formacao', L('Formação', 'Education')],
    ['certificados', L('Certificados', 'Certificates')],
    ['mentorias', L('Mentorias, palestras e visitas', 'Mentorships, talks and visits')],
    ['hobbies', L('Fora do código', 'Away from code')],
    ['contato', L('Contato', 'Contact')],
  ],
  hero: {
    loading: L('Carregando a bancada 3D…', 'Loading the 3D desk…'),
    unavailable: L('Cena 3D indisponível.', '3D scene unavailable.'),
    label: L(
      'Bancada 3D com computador retrô, teclado, torre, planta e caneca. Os atalhos a seguir levam às seções do portfólio.',
      '3D desk with a retro computer, keyboard, tower, plant and mug. The following shortcuts lead to the portfolio sections.',
    ),
  },
  contact: {
    copy: L('Copiar e-mail pessoal', 'Copy personal email'),
    copied: L('E-mail copiado!', 'Email copied!'),
    select: L('Selecione o endereço para copiar.', 'Select the address to copy it.'),
    networks: L('Redes sociais e contato direto', 'Social networks and direct contact'),
    resume: L('Baixar currículo (PDF)', 'Download resume (PDF)'),
  },
  terminal: {
    placeholder: L('digite help e tecle enter', 'type help and press enter'),
    input: L('Digite um comando', 'Type a command'),
    log: L('Saída do terminal', 'Terminal output'),
    chips: L('Comandos do terminal', 'Terminal commands'),
    unknown: L('comando não encontrado. Digite help para ver os comandos.', 'command not found. Type help to see the commands.'),
    welcome: L('Olá! Digite help ou escolha um comando abaixo.', 'Hi! Type help or pick a command below.'),
  },
  about: {
    title: L('Sobre mim', 'About me'),
    portraitAlt: L('Retrato de Rafael Tunes Mathiensen', 'Portrait of Rafael Tunes Mathiensen'),
  },
  hobbies: { title: L('Fora do código', 'Away from code') },
  experience: {
    title: L('Experiência', 'Experience'),
    path: '~/rafael/experiencia',
    explorer: 'EXPLORER',
    files: L('Arquivos de experiência', 'Experience files'),
    modes: L('Modo de visualização', 'View mode'),
    code: L('Código', 'Code'),
    summary: L('Resumo', 'Summary'),
    line: L('Ln {n}, Col 1', 'Ln {n}, Col 1'),
  },
  case: {
    seal: L('TCC', 'Capstone'),
    by: L('Por', 'By'),
    live: L('Acessar plataforma', 'Open the platform'),
    code: L('Ver código', 'View source'),
    docs: L('Ver documentação', 'Read the docs'),
    visit: L('Visitar a página inicial do BidXchange', 'Visit the BidXchange home page'),
    roleTitle: L('Minha participação', 'My role'),
    architectureTitle: L('Arquitetura', 'Architecture'),
    stackTitle: 'Stack',
    flowTitle: L('Da cotação à negociação', 'From quote to negotiation'),
    stepsLabel: L('Etapas da cotação', 'Quote steps'),
    previousStep: L('Etapa anterior', 'Previous step'),
    nextStep: L('Próxima etapa', 'Next step'),
    audienceTitle: L('Funcionalidades por perfil', 'Features by user type'),
    audienceLabel: L('Perfil de usuário', 'User type'),
  },
  projects: {
    title: L('Outros projetos', 'Other projects'),
    live: L('Ver site', 'Live site'),
    code: L('Código no GitHub', 'Source on GitHub'),
  },
  skills: {
    title: L('Tecnologias', 'Skills'),
    highlight: L('Destacar:', 'Highlight:'),
    filterLabel: L('Destacar tecnologias por uso', 'Highlight skills by use'),
    all: L('Todas', 'All'),
  },
  education: {
    locale: L('pt-BR', 'en-US'),
    title: L('Formação', 'Education'),
    status: L('Em andamento', 'In progress'),
    certificates: L('Certificados', 'Certificates'),
    openCert: L('Ver certificado', 'View certificate'),
    closeCert: L('Fechar certificado', 'Close certificate'),
    originalPdf: L('Abrir PDF original', 'Open original PDF'),
    verify: L('Verificar autenticidade', 'Verify authenticity'),
    unavailable: L('Prévia indisponível', 'Preview unavailable'),
    certAlt: L('Certificado de {title} emitido por {issuer}', '{title} certificate issued by {issuer}'),
    activities: L('Mentorias, palestras e visitas', 'Mentorships, talks and visits'),
    album: L('Álbum de encontros', 'Photo album'),
    carousel: L('carrossel', 'carousel'),
    choosePhoto: L('Escolher foto', 'Choose photo'),
    photoLabel: L('Foto {n}.', 'Photo {n}.'),
    stageLabel: L('Fotos dos encontros. Use as setas para navegar.', 'Event photos. Use the arrow keys to navigate.'),
    previousPhoto: L('Foto anterior', 'Previous photo'),
    nextPhoto: L('Próxima foto', 'Next photo'),
    pause: L('Pausar troca automática', 'Pause slideshow'),
    resume: L('Retomar troca automática', 'Resume slideshow'),
    photoOf: L('Foto {n} de {total}', 'Photo {n} of {total}'),
    reportsLabel: L('Relatos das atividades', 'Activity notes'),
    reportOf: L('Relato {n} de {total}', 'Note {n} of {total}'),
    progress: L('Posição na lista de relatos', 'Position in the notes list'),
    previousReport: L('Relato anterior', 'Previous note'),
    nextReport: L('Próximo relato', 'Next note'),
  },
};

export function getContent(lang = 'pt') {
  const content = localize({ profile, experience, skills, tcc, projects, events, gallery, certificates, hobbies, ui }, lang);
  content.comandos = terminalCommands(lang, content.profile, content.hobbies);
  content.githubAccount = account;
  content.lang = lang;
  return content;
}
