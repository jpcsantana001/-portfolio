// -----------------------------------------------------------------------
// Conteúdo do portfólio. Edite este arquivo para atualizar textos, links
// e adicionar novos projetos ou experiências — os componentes só lêem
// os dados daqui, então você não precisa mexer em JSX para atualizar
// informações.
// -----------------------------------------------------------------------

export const personal = {
  name: "João Pedro Santana",
  fullName: "João Pedro Santana dos Anjos",
  role: "Assessor de Diretoria Júnior · Desenvolvedor Full Stack",
  age: 19,
  location: "Umuarama, PR",
  tagline:
    "Assessoro a Diretoria Regional da Ademicon Noroeste na organização de demandas, agenda executiva, indicadores e relatórios comerciais — e sigo cuidando do Gestor360, o sistema de gestão usado pela empresa.",
  status: "Assessor de Diretoria Júnior na Hub33 / Ademicon",
  email: "joaoanjossantana@gmail.com",
  github: "https://github.com/jpcsantana001",
  linkedin:
    "https://www.linkedin.com/in/jo%C3%A3o-pedro-santana-dos-anjos-016b10312",
};

// -----------------------------------------------------------------------
// Marcas exibidas no site. `logo` aponta para arquivos em public/logos
// (variante `dark` usada no tema escuro). Quem não tem arquivo de logo cai
// no selo tipográfico com o `monogram`. Para trocar por um logo real,
// coloque o SVG/PNG em public/logos e preencha o campo `logo`.
// -----------------------------------------------------------------------

export type BrandKey =
  | "hub33"
  | "ademicon"
  | "winsite"
  | "zaeli"
  | "proativa"
  | "unipar"
  | "sesi";

export type Brand = {
  name: string;
  monogram: string;
  logo?: { light: string; dark: string; width: number; height: number };
  /** Altura de exibição do logo, equilibrando proporções diferentes. */
  logoHeight?: number;
  /** Logo cuja cor de marca não sobrevive ao tema escuro: recebe um chip claro. */
  chipOnDark?: boolean;
  site?: string;
};

export const brands: Record<BrandKey, Brand> = {
  hub33: {
    name: "Hub33",
    monogram: "H33",
    logo: {
      light: "/logos/hub33.png",
      dark: "/logos/hub33.png",
      width: 176,
      height: 176,
    },
    logoHeight: 40,
  },
  ademicon: {
    name: "Ademicon",
    monogram: "AD",
    logo: {
      light: "/logos/ademicon.svg",
      dark: "/logos/ademicon-dark.svg",
      width: 850,
      height: 185,
    },
    logoHeight: 20,
    site: "https://www.ademicon.com.br",
  },
  winsite: {
    name: "Winsite Sistemas",
    monogram: "WS",
    logo: {
      light: "/logos/winsite.png",
      dark: "/logos/winsite-dark.png",
      width: 440,
      height: 177,
    },
    logoHeight: 28,
    site: "https://winsitesistemas.com.br",
  },
  zaeli: {
    name: "Alimentos Zaeli",
    monogram: "ZA",
    logo: {
      light: "/logos/zaeli.png",
      dark: "/logos/zaeli.png",
      width: 144,
      height: 144,
    },
    logoHeight: 36,
  },
  proativa: {
    name: "Clínica Pró-Ativa",
    monogram: "PA",
    logo: {
      light: "/logos/proativa.png",
      dark: "/logos/proativa.png",
      width: 150,
      height: 150,
    },
    logoHeight: 36,
  },
  unipar: {
    name: "Unipar",
    monogram: "UP",
    logo: {
      light: "/logos/unipar.svg",
      dark: "/logos/unipar-dark.svg",
      width: 300,
      height: 106,
    },
    logoHeight: 26,
    site: "https://www.unipar.br",
  },
  sesi: {
    name: "SESI — Serviço Social da Indústria",
    monogram: "SESI",
    logo: {
      light: "/logos/sesi.png",
      dark: "/logos/sesi.png",
      width: 436,
      height: 110,
    },
    logoHeight: 24,
    chipOnDark: true,
  },
};

// Currículo: o PDF é gerado imprimindo a página /curriculo (mesma fonte de
// dados deste arquivo). Para atualizá-lo, veja o README.
export const resume = {
  page: "/curriculo",
  pdf: "/curriculo-joao-pedro-santana.pdf",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  brand: BrandKey;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    company: "Hub33 / Ademicon",
    brand: "ademicon",
    role: "Assessor de Diretoria Júnior",
    period: "dez. 2026 – atual",
    current: true,
    bullets: [
      "Organização e acompanhamento das demandas e pendências da Diretoria.",
      "Organização da agenda executiva, visitas, feedbacks e treinamentos.",
      "Preparação de documentos, apresentações, atas e sínteses.",
      "Montagem de relatórios comerciais e organização de indicadores.",
      "Uso de inteligência artificial e apoio a automações e testes dos sistemas.",
      "Manutenção e evolução do Gestor360 e de outros sistemas internos da empresa.",
    ],
  },
  {
    company: "Hub33 / Ademicon",
    brand: "ademicon",
    role: "Estagiário de Desenvolvimento Full Stack",
    period: "ago. 2026 – nov. 2026",
    bullets: [
      "Desenvolvimento e manutenção de sistemas web, atuando em frontend e backend.",
      "Desenvolvimento de funcionalidades para sistemas internos da empresa.",
      "Integração com banco de dados e APIs.",
      "Correção de bugs e melhorias em sistemas existentes.",
      "Participação na evolução do Gestor360, sistema de gestão da empresa.",
      "Trabalho com autenticação, permissões, RBAC, dashboards, módulos administrativos e regras de negócio.",
      "Uso de Git/GitHub e ambientes de desenvolvimento e deploy.",
      "Contato constante com tecnologias modernas do ecossistema JavaScript/TypeScript.",
    ],
  },
  {
    company: "Winsite Sistemas",
    brand: "winsite",
    role: "Estagiário em Desenvolvimento de Sistemas e Web",
    period: "set. 2025 – nov. 2025",
    bullets: [
      "Desenvolvimento frontend e backend.",
      "Criação e manutenção de sistemas web.",
      "Configuração de fluxos de dados no Pentaho Data Integration (Spoon).",
      "Aprendizado e aplicação prática de tecnologias de desenvolvimento.",
    ],
  },
  {
    company: "Alimentos Zaeli",
    brand: "zaeli",
    role: "Assistente de Suporte de TI",
    period: "mar. 2025 – mai. 2025",
    bullets: [
      "Atendimento e suporte técnico aos usuários.",
      "Resolução de problemas técnicos.",
      "Participação em projetos utilizando ferramentas low-code.",
      "Experiência com infraestrutura e suporte corporativo.",
    ],
  },
  {
    company: "Clínica Pró-Ativa",
    brand: "proativa",
    role: "Assistente Administrativo",
    period: "out. 2022 – dez. 2022",
    bullets: [
      "Atendimento ao público.",
      "Organização de informações e formulários.",
      "Apoio em processos administrativos.",
    ],
  },
];

export const techStack: string[] = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "HTML",
  "CSS",
  "SQL",
  "PostgreSQL",
  "Pentaho",
  "Supabase",
  "Vercel",
  "Docker",
  "Git",
  "GitHub",
];

export type Specialty = {
  title: string;
  description: string;
};

export const specialties: Specialty[] = [
  {
    title: "Gestão de demandas da Diretoria",
    description: "Organização e acompanhamento de demandas, pendências e prazos até a conclusão.",
  },
  {
    title: "Agenda executiva",
    description: "Organização de agenda, visitas às unidades, feedbacks e treinamentos.",
  },
  {
    title: "Relatórios & indicadores",
    description: "Montagem de relatórios comerciais e organização de indicadores para apoiar decisões.",
  },
  {
    title: "Documentos & apresentações",
    description: "Preparação de documentos, apresentações, atas e sínteses do que foi decidido.",
  },
  {
    title: "Sistemas de gestão",
    description: "Manutenção e evolução do Gestor360: autenticação, permissões, dashboards e módulos administrativos.",
  },
  {
    title: "IA & automação",
    description: "Uso de inteligência artificial e apoio a automações e testes para ganhar tempo na rotina.",
  },
];

export type TechGroup = { area: string; items: string };

export const gestor360 = {
  name: "Gestor360",
  stack:
    "Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase/PostgreSQL · Vercel",
  description:
    "Plataforma de gestão empresarial desenvolvida pela equipe da Hub33 para centralizar processos e informações da empresa. Participei do time que desenvolveu o sistema e sigo cuidando da manutenção e da evolução dele junto com o trabalho de assessoria — não é um projeto pessoal, mas um produto real em produção.",
  modules: [
    "Autenticação e login",
    "Usuários e perfis",
    "Controle de acesso / RBAC",
    "Unidades",
    "Cadastro de pessoas",
    "Consultores",
    "Equipes",
    "Auditoria",
    "Comercial",
    "Produção",
    "Metas",
    "Dashboards",
    "Gestão",
    "Financeiro",
    "Recursos Humanos",
  ],
  highlights: [
    "Gestão comercial e financeira multiunidade em produção, com motor de cálculo de comissão e repasse mensal implementado em PL/pgSQL.",
    "Permissões modeladas por capacidade, com Row Level Security aplicado em cerca de 64 tabelas e auditoria de exposição do schema.",
    "Pipeline de importação de planilhas (XLSX/CSV) com conciliação, prévia e confirmação por hash antes da gravação.",
    "Ambiente de homologação separado da produção, com migrations idempotentes que reconstroem o schema do zero a partir do Git.",
  ],
  tech: [
    {
      area: "Front-end",
      items:
        "Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, next-themes",
    },
    {
      area: "Back-end & dados",
      items:
        "PostgreSQL via Supabase (@supabase/ssr), funções PL/pgSQL, views, migrations versionadas, Row Level Security por capacidade, triggers e controle de concorrência",
    },
    {
      area: "Infraestrutura",
      items:
        "Vercel (deploy, cron jobs e previews), Docker para o Supabase local, Supabase CLI, Git/GitHub com branches, PRs e revisão",
    },
    {
      area: "Integrações",
      items:
        "Cloudflare Turnstile na proteção de login, Resend para e-mail transacional, Google Drive API para ingestão de planilhas, exceljs e papaparse na importação XLSX/CSV",
    },
    {
      area: "Qualidade & segurança",
      items:
        "Suíte de testes SQL (9 arquivos, 72 asserções) cobrindo motor de cálculo, RLS, exposição de schema e concorrência; headers de segurança HTTP (CSP, nosniff, Referrer-Policy, Permissions-Policy)",
    },
  ] satisfies TechGroup[],
};

export type Principle = {
  title: string;
  description: string;
};

export const principles: Principle[] = [
  {
    title: "Entender o problema primeiro",
    description: "Compreender a necessidade real antes de propor uma solução — no processo ou no código.",
  },
  {
    title: "Organização e acompanhamento",
    description: "Cada demanda registrada, com responsável e prazo, acompanhada até ser concluída.",
  },
  {
    title: "Comunicação clara",
    description: "Atas, sínteses e retornos objetivos, para que todos saibam o que foi combinado.",
  },
  {
    title: "Decisão baseada em dados",
    description: "Indicadores e relatórios organizados para dar visibilidade aos resultados.",
  },
  {
    title: "Banco de dados",
    description: "Modelagem de dados pensando em consistência e performance.",
  },
  {
    title: "Segurança",
    description: "Autenticação, permissões e boas práticas em cada camada do sistema.",
  },
  {
    title: "Testes",
    description: "Validação do que é construído antes de chegar em produção.",
  },
  {
    title: "Deploy",
    description: "Publicação e acompanhamento do sistema em ambiente real.",
  },
  {
    title: "IA como ferramenta de produtividade",
    description: "Uso de IA para acelerar pesquisa, debugging e construção de soluções.",
  },
];

export type EducationItem = {
  course: string;
  detail?: string;
  institution: string;
  period: string;
  status: string;
  current?: boolean;
  brand: BrandKey;
};

export const education: EducationItem[] = [
  {
    course: "Engenharia de Software",
    detail: "Bacharelado",
    institution: "Unipar — Universidade Paranaense",
    period: "fev. 2026 – dez. 2029 (previsão)",
    status: "Em andamento",
    current: true,
    brand: "unipar",
  },
  {
    course: "Ensino Médio",
    detail: "Itinerário formativo de exatas",
    institution: "Colégio SESI Umuarama",
    period: "fev. 2023 – dez. 2025",
    status: "Concluído",
    brand: "sesi",
  },
];

export type Course = {
  title: string;
  provider?: string;
  status: "Concluído" | "Em andamento";
};

// Fonte: currículo (set/2026). Para adicionar um curso, inclua um item aqui.
export const courses: Course[] = [
  {
    title: "Programação em Python — básico",
    provider: "Fundação Bradesco",
    status: "Concluído",
  },
  {
    title: "Manutenção de computadores e celulares",
    status: "Concluído",
  },
];

export type Language = {
  name: string;
  level: string;
};

export const languages: Language[] = [
  { name: "Português", level: "Língua materna" },
  { name: "Inglês", level: "Intermediário" },
];

export const leadership = {
  role: "Secretário-geral do grêmio estudantil",
  place: "Colégio SESI Umuarama",
  note: "Cargo eleito de representação estudantil.",
};

export const robotics = {
  period: "2023 – 2025",
  place: "Colégio SESI Umuarama",
  roles: ["Programador", "Monitor de programação", "Capitão da equipe"],
  description:
    "Durante o ensino médio no Colégio SESI de Umuarama integrei a equipe de robótica. Entrei como programador, passei a monitor da programação e cheguei a capitão da equipe. Foi onde aprendi a trabalhar sob pressão, coordenar pessoas e aplicar raciocínio técnico em problemas reais — base que trago para a assessoria e para o desenvolvimento de software. A participação se encerrou com a conclusão do ensino médio, em dezembro de 2025.",
};

// -----------------------------------------------------------------------
// Financeiro360 — estudo de caso exibido na seção de projetos.
// -----------------------------------------------------------------------

export type CaseItem = { title: string; text: string };

export const financeiro360 = {
  name: "Financeiro360",
  subtitle: "Sistema de gestão financeira e de comissões",
  meta: "Hub33 / Ademicon Noroeste · set.–dez. 2026 · Full Stack",
  problem:
    "Uma rede de franquias de consórcio com 7 unidades controlava comissões, repasses aos consultores e despesas em planilhas, em sistemas separados e em pagamentos via Pix sem registro no sistema. O mesmo consultor aparecia em vários lugares, os valores não batiam entre as fontes e as conferências mensais eram feitas à mão.",
  solutionIntro:
    "Um sistema web único, com uma só base de dados, que centraliza:",
  solution: [
    {
      title: "Comissões e repasses",
      text: "Importa o extrato mensal da administradora, casa cada parcela paga com a venda certa, calcula a comissão de cada consultor e supervisor (com imposto e IR) e agrupa os valores em lotes de pagamento por unidade.",
    },
    {
      title: "Ajustes",
      text: "Descontos e acréscimos por pessoa e por mês, cada um com motivo e histórico. O cancelamento não apaga o registro.",
    },
    {
      title: "Lançamentos financeiros",
      text: "Contas a pagar e a receber, com fluxo de aprovação de despesas.",
    },
    {
      title: "DRE",
      text: "Resultado do mês por competência. Lançamentos ainda sem classificação aparecem numa linha própria em vez de sumir.",
    },
    {
      title: "Conciliação bancária",
      text: "Importa extratos OFX, XLSX e CSV, classifica os movimentos com regras automáticas, detecta linhas duplicadas e deixa as transferências entre empresas do grupo fora do faturamento.",
    },
    {
      title: "Folha mensal",
      text: "Salários, 13º, férias, bônus e rescisão.",
    },
    {
      title: "Base compartilhada",
      text: "Login, perfis, permissões por unidade, cadastro único de pessoas e auditoria.",
    },
  ] satisfies CaseItem[],
  decisions: [
    {
      title: "Regras críticas no banco",
      text: "O cálculo de comissões e a abertura e o pagamento de lotes rodam em funções PL/pgSQL, e o banco é a única porta de escrita. Isso impede, por exemplo, que a mesma comissão entre em dois lotes.",
    },
    {
      title: "Separar os fatos",
      text: "O lançamento diz quanto a pessoa tem direito; o repasse diz quando o dinheiro saiu. Assim o histórico de comissões nunca é alterado retroativamente.",
    },
    {
      title: "Importação idempotente",
      text: "Cada arquivo importado é identificado por um hash, então o mesmo extrato nunca entra duas vezes.",
    },
    {
      title: "Segurança",
      text: "Row Level Security no PostgreSQL e permissões por perfil e por unidade.",
    },
    {
      title: "Validação antes de confiar",
      text: "Antes de colocar o sistema em uso, simulei um mês inteiro de repasses numa cópia do banco e expliquei, item por item, toda a diferença em relação ao que tinha sido pago de fato. Depois, refiz cálculos de forma independente e eles bateram ao centavo.",
    },
  ] satisfies CaseItem[],
  stack: [
    {
      area: "Front-end",
      items: "Next.js (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4",
    },
    {
      area: "Dados",
      items: "PostgreSQL / Supabase — PL/pgSQL, migrations versionadas, RLS, triggers",
    },
    {
      area: "Infraestrutura",
      items: "Vercel, Docker, GitHub",
    },
    {
      area: "Integrações",
      items: "exceljs, papaparse, Resend, Cloudflare Turnstile",
    },
    {
      area: "Qualidade",
      items: "Suíte de testes em SQL cobrindo o cálculo, o RLS e a concorrência",
    },
  ] satisfies TechGroup[],
  results: [
    "Repasses mensais das 7 unidades calculados e conferidos dentro do sistema, sem planilha paralela.",
    "Ajustes que antes ficavam salvos só no navegador de uma pessoa passaram a ter histórico e auditoria.",
    "Lançamentos de outro sistema financeiro migrados para a base central.",
  ],
};
