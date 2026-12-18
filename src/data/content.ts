// ============================================================================
//  CONTEÚDO DO PORTFÓLIO  —  edite SOMENTE este arquivo para mudar o site.
// ----------------------------------------------------------------------------
//  Para adicionar um projeto novo no futuro: copie um bloco dentro de
//  `projects` e cole no fim da lista, mudando os campos. Nada de mexer no
//  layout. Salvou aqui, o site inteiro se atualiza.
// ============================================================================

export const profile = {
  nome: "Vitor Pereira Dias",
  titulo: "Desenvolvedor de Software | IA, Automação & Cibersegurança | Engenharia da Computação",
  local: "Goiânia, Goiás · Brasil",
  email: "vtpdias@gmail.com",
  telefone: "+55 (62) 99652-4946",
  github: "https://github.com/Varpei",
  linkedin: "https://www.linkedin.com/in/vitor-pereira-dias-a26b0627b/",
  // Frase de impacto que aparece grande no topo:
  manchete:
    "Desenvolvedor de Software | IA, Automação & Cibersegurança | Engenharia da Computação",
};

export const sobre = [
  "Graduando em Engenharia da Computação e Técnico em Tecnologia da Informação e Comunicação (TIC), com experiência prática em desenvolvimento de software, infraestrutura de TI corporativa e suporte técnico. Atuo na construção de aplicações modernas, arquitetura de bancos de dados em nuvem e implementação de fluxos inteligentes utilizando Inteligência Artificial e ferramentas de automação. Minha base em redes, servidores e arquitetura de sistemas me permite projetar soluções completas que unem engenharia de software, automação de processos e Cibersegurança.",
];

// ----------------------------------------------------------------------------
//  EXPERIÊNCIA  (mais recente primeiro)
// ----------------------------------------------------------------------------
export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  atual?: boolean;
  vinculo: "Estágio" | "CLT";
  descricao: string;
  destaques: string[];
}

export const experiencias: Experiencia[] = [
  {
    empresa: "Tribunal Regional Eleitoral de Goiás (TRE-GO)",
    cargo: "Analista de Redes",
    periodo: "Fev 2026 — presente",
    atual: true,
    vinculo: "Estágio",
    descricao:
      "Suporte de rede e identidade para servidores públicos e Zonas Eleitorais do estado.",
    destaques: [
      "Gestão de contas e permissões no Active Directory (AD)",
      "Configuração de VPNs e de CheckPoints para as Zonas Eleitorais",
      "Configuração de IPs e gerenciamento dos CheckPoints por Zona",
      "Documentação e vínculo de autenticadores ao AD",
    ],
  },
  {
    empresa: "Água Santa Construtora Inc.",
    cargo: "Analista de TI",
    periodo: "Fev 2025 — Fev 2026",
    vinculo: "Estágio",
    descricao:
      "Operação completa de TI da construtora: do suporte ao usuário à infraestrutura crítica.",
    destaques: [
      "Manutenção de servidores, redes e sistemas de segurança",
      "Gestão de banco de dados e documentação técnica",
      "Análise e melhoria de processos de TI e segurança da informação",
      "Apoio ao desenvolvimento de software",
    ],
  },
  {
    empresa: "Maluvinfo Assessoria em Informática",
    cargo: "Analista de TI",
    periodo: "Jun 2015 — Jan 2025",
    vinculo: "CLT",
    descricao:
      "Quase 10 anos atendendo empresas de Goiânia (residências, imobiliária, construtora e diversos estabelecimentos) no leque completo de TI.",
    destaques: [
      "Suporte técnico e atendimento a chamados",
      "Manutenção de servidores, redes e sistemas de segurança",
      "Instalação e manutenção de impressoras; gestão de banco de dados",
      "Projetos de implementação de tecnologia e melhoria de processos",
    ],
  },
];

// ----------------------------------------------------------------------------
//  SKILLS  (agrupadas por categoria — adicione/remova itens à vontade)
// ----------------------------------------------------------------------------
export interface GrupoSkill {
  categoria: string;
  itens: string[];
}

export const skills: GrupoSkill[] = [
  {
    categoria: "Linguagens & Dev",
    itens: ["Python", "C", "C++", "Java", "JavaScript/TypeScript", "HTML5", "CSS3", "SQL", "Git", "GitHub"],
  },
  {
    categoria: "Frameworks",
    itens: ["Spring Boot", "Spring Security", "React", "Next.js", "Node.js", "FastAPI"],
  },
  {
    categoria: "IA & Automação",
    itens: ["n8n", "Claude API", "Google AI Studio", "Agentes de IA", "Automação de Workflows", "Bash", "PowerShell"],
  },
  {
    categoria: "Cloud, Dados & Cibersegurança",
    itens: ["Supabase", "PostgreSQL", "Linux", "Windows Server", "Redes TCP/IP", "Cibersegurança", "Docker", "Active Directory", "VPN", "CheckPoint"],
  },
];

export interface Especialidade {
  titulo: string;
  descricao: string;
}

export const especialidades: Especialidade[] = [
  {
    titulo: "Desenvolvimento de Software & Cloud DB",
    descricao:
      "Criação de aplicações e sistemas utilizando Python, C, C++, Java e tecnologias Web, com arquitetura de bancos de dados em nuvem (Supabase / PostgreSQL) e integração de APIs REST.",
  },
  {
    titulo: "Inteligência Artificial & Automação",
    descricao:
      "Desenvolvimento de agentes de IA, integração de LLMs via API (Claude API, Google AI Studio) e automação de workflows ponta a ponta utilizando n8n e scripts customizados.",
  },
  {
    titulo: "Cibersegurança & Infraestrutura de TI",
    descricao:
      "Administração e segurança de redes (TCP/IP), diagnóstico de infraestrutura, gerenciamento de servidores (Linux/Windows), controle de acesso e aplicação de boas práticas de segurança da informação.",
  },
  {
    titulo: "Engenharia da Computação & Baixo Nível",
    descricao:
      "Base sólida em arquitetura de computadores, sistemas embarcados, estruturas de dados e otimização de performance.",
  },
];

// ----------------------------------------------------------------------------
//  PROJETOS  ← COPIE UM BLOCO E COLE NO FIM PARA ADICIONAR UM PROJETO NOVO
// ----------------------------------------------------------------------------
export interface Projeto {
  nome: string;
  resumo: string;
  papel: string;          // ex.: "Full-stack", "Backend", "Freelance"
  stack: string[];
  destaques: string[];
  repos: { label: string; url: string }[];
  demo?: string;          // opcional: link de demo ao vivo
}

export const projetos: Projeto[] = [
  {
    nome: "Sistema de Barbearia (Full-stack)",
    resumo:
      "Sistema de agendamento para barbearia que evoluiu de uma API simples para uma plataforma completa com autenticação, papéis e frontend próprio.",
    papel: "Full-stack · projeto pessoal",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA", "PostgreSQL", "Next.js", "TypeScript"],
    destaques: [
      "Autenticação JWT com papéis distintos (admin, barbeiro, cliente)",
      "Agendamento com controle de status e agendador (scheduler)",
      "Tratamento global de exceções e suíte de testes (test-first)",
      "Frontend em Next.js com painéis separados por tipo de usuário",
    ],
    repos: [
      { label: "Backend (evoluído)", url: "https://github.com/Varpei/evolucao-backend" },
      { label: "Frontend", url: "https://github.com/Varpei/evolucao-frontend" },
      { label: "Backend (v1)", url: "https://github.com/Varpei/barbearia-backend" },
    ],
  },
  {
    nome: "Plataforma de Questões",
    resumo:
      "Projeto freelance: plataforma de estudo que extrai questões de PDFs automaticamente e monta quizzes e simulados.",
    papel: "Full-stack · freelance",
    stack: ["React", "TypeScript", "Vite", "shadcn/ui", "Supabase", "FastAPI", "Python", "pdf.js"],
    destaques: [
      "Extração de questões de PDF via serviço em FastAPI (Python) + pdf.js",
      "Autenticação e persistência com Supabase",
      "Modos de quiz e simulado com painel administrativo",
      "Interface acessível construída com shadcn/ui",
    ],
    repos: [
      { label: "Repositório", url: "https://github.com/Varpei/Plataforma-de-Questoes-FREELANCER" },
    ],
  },
  {
    nome: "Sistema de Segurança com Reconhecimento Facial",
    resumo:
      "Protótipo de segurança que identifica rostos em vídeo e dispara alertas automaticamente.",
    papel: "Protótipo · projeto pessoal",
    stack: ["Python", "YOLOv8", "InsightFace", "n8n", "Webhooks"],
    destaques: [
      "Detecção facial com YOLOv8 e reconhecimento com InsightFace",
      "Disparo automático de alertas via webhooks integrados ao n8n",
    ],
    repos: [],
  },
  {
    nome: "Bots de Automação",
    resumo:
      "Scripts para gerenciar e responder automaticamente mensagens em plataformas de mensageria.",
    papel: "Automação · projeto pessoal",
    stack: ["Python", "Selenium", "Requests", "Node.js"],
    destaques: [
      "Automação de navegação e envio com Selenium e Requests",
      "Respostas automáticas em plataformas de mensageria com Node.js",
    ],
    repos: [],
  },
];

export const formacao = [
  {
    titulo: "Bacharelado em Engenharia da Computação",
    instituicao: "PUC-GO — Pontifícia Universidade Católica de Goiás",
    periodo: "7º período (em andamento)",
  },
];

export const cursos = [
  "Versionamento de Código com Git e GitHub — BootCamp Santander (2024)",
  "Monitoria em Algoritmos — PUC-GO (2023)",
  "Lógica de Programação — Softblue (2022)",
  "Python: Desenvolvimento de Jogos — Udemy (2023)",
  "Bot de atendimento no WhatsApp (Python/PHP) — Udemy (2025)",
  "Skills do Futuro e IA - ALURA 2026",
  "IA: explorando o potencial da inteligência artificial generativa - ALURA 2026",
  "ChatGPT: otimizando a qualidade dos resultados - ALURA 2026",
  "Engenharia de Prompt: criando prompts eficazes para IA Generativa - ALURA 2026",
  "Scrum: agilidade em seu projeto - ALURA 2026",
  "Prompts Assertivos — BootCamp Santander (2024)",
  "Hackathon: Agentes de Inteligência Artificial — AKCIT Camp (2026)",
];
