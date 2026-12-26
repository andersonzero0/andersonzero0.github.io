import { TranslationContent } from "./types";

export const pt: TranslationContent = {
  meta: {
    title: "Anderson Viana — Engenheiro de Software Backend",
  },
  nav: {
    projects: "Projetos",
    activity: "Atividade",
    experience: "Experiência",
    stack: "Stack",
    contact: "Contato",
    blog: "Blog",
    cv: "CV",
    searchPlaceholder: "Ir para seção, projeto ou preferência...",
    toggleTheme: "Alternar tema claro/escuro",
    openMenu: "Abrir menu de navegação",
  },
  hero: {
    availability: "Aberto a posições Backend Pleno / Sênior",
    location: "Fortaleza, CE · Remoto ou Híbrido",
    headlineStart: "Sistemas feitos para escalar",
    headlineAccent: "em silêncio.",
    headlineEnd: "",
    sub: "Engenheiro Backend com 3+ anos colocando sistemas distribuídos, White Label e multi-tenant em produção. Node.js, NestJS, TypeScript, AWS e PostgreSQL com foco em rastreabilidade e alta disponibilidade.",
    ctaPrimary: "Entrar em contato",
    ctaSecondary: "Baixar CV",
    ctaCvNote: "PT",
    figLabel: "FIG. 01",
    figCaption: "Busto · Halftone Ocre",
    roleTag: "BACKEND · SISTEMAS DISTRIBUÍDOS",
    copyEmail: "Copiar e-mail",
    emailCopied: "E-mail copiado",
  },
  metrics: {
    label: "IMPACTO EM PRODUÇÃO // PROFILE.PDF",
    items: [
      { value: "~15", unit: "min", caption: "MTTR de incidentes com auditoria + Athena" },
      { value: "2h → min", unit: "", caption: "Propagação multi-tenant automatizada" },
      { value: "70+", unit: "tabelas", caption: "Mapeadas no orquestrador v1 → v2" },
      { value: "30+", unit: "tenants", caption: "15k+ usuários sob observabilidade" },
      { value: "-40%", unit: "latência", caption: "Chat real-time com Redis e Kafka" },
    ],
  },
  projects: {
    index: "01 // ARQUITETURA & CASES",
    title: "Projetos selecionados",
    subtitle:
      "Sistemas reais de auditoria, replicação multi-tenant, migrações críticas e mensageria em tempo real. Clique para inspecionar o fluxo arquitetural.",
    badgeInternal: "Case interno",
    badgeOss: "Open Source",
    viewCase: "Inspecionar case",
    sourceCode: "Ver código",
    pegLabel: "FIG. 02 · CARMIM",
    pegTitle: "Sistemas em movimento",
    pegDesc:
      "Duas tintas de gravura e um único algoritmo de pontos — disciplina clássica aplicada a infraestrutura moderna.",
    dialog: {
      problem: "Contexto & Problema",
      solution: "Solução Técnica",
      impact: "Resultado em Produção",
      architecture: "Fluxo da Arquitetura",
      stack: "Tecnologias",
      internalNote: "Projeto corporativo privado — código-fonte restrito por confidencialidade.",
    },
    items: [
      {
        id: "audit-pipeline",
        index: "01",
        category: "observabilidade · multi-tenant",
        title: "Pipeline de Auditoria Distribuída",
        year: "2026",
        kind: "internal",
        summary:
          "Visibilidade operacional centralizada para 4 microsserviços independentes e 15k+ usuários via SQS FIFO, Kinesis Firehose, S3 e Athena.",
        problem:
          "A plataforma possuía um ponto cego de rastreabilidade: investigar incidentes exigia correlacionar manualmente logs fragmentados entre 4 microsserviços distintos.",
        solution:
          "Arquitetado um pipeline unificado capturando 4 tipos de eventos (HTTP, entidade, contexto e banco) com ordenação garantida em SQS FIFO, ingestão via Kinesis Firehose, persistência particionada no S3 e consultas SQL ad-hoc no Amazon Athena.",
        impact:
          "MTTR de incidentes reduzido para ~15 minutos, eliminando investigação manual fragmentada em uma operação com 15k+ usuários ativos.",
        architecture: ["4 Microsserviços", "SQS FIFO", "Kinesis Firehose", "Amazon S3", "Athena"],
        tags: ["NestJS", "AWS SQS FIFO", "Kinesis Firehose", "S3", "Athena", "CLS"],
      },
      {
        id: "wal-replication",
        index: "02",
        category: "cdc · postgres · multi-tenant",
        title: "Replicação Lógica WAL / pgoutput",
        year: "2026",
        kind: "internal",
        summary:
          "Monitoramento automático de alterações de dados em ~30 bases PostgreSQL multi-tenant com eleição de líder via DynamoDB e SSM.",
        problem:
          "Rastrear mutações de dados diretamente em ~30 bancos isolados por tenant de forma confiável e sem intervenção manual gerava risco operacional em fluxos de compliance.",
        solution:
          "Módulo de replicação lógica usando WAL/pgoutput no PostgreSQL com eleição de líder para evitar duplicidade de consumo e registro dinâmico de bancos via AWS DynamoDB e SSM.",
        impact:
          "Cobertura automática de ~30 bases multi-tenant sem operação manual, fortalecendo rastreabilidade e estabilidade de compliance e Leads.",
        architecture: ["PostgreSQL WAL", "pgoutput", "Leader Election", "DynamoDB / SSM", "Audit Stream"],
        tags: ["PostgreSQL", "WAL", "pgoutput", "DynamoDB", "AWS SSM", "Node.js"],
      },
      {
        id: "tenant-propagation",
        index: "03",
        category: "event-driven · white label",
        title: "Propagação Multi-Tenant",
        year: "2025",
        kind: "internal",
        summary:
          "Replicação assíncrona de 8 entidades entre 30+ tenants via AWS SQS, DynamoDB e S3 com trilha completa de auditoria.",
        problem:
          "Propagar configurações e dados entre mais de 30 tenants White Label era um processo operacional recorrente que consumia cerca de 2 horas por execução.",
        solution:
          "Sistema de propagação orientado a eventos com filas AWS SQS, controle de estado e histórico de execução em DynamoDB e armazenamento de payloads no S3.",
        impact:
          "Tempo operacional reduzido de ~2 horas para poucos minutos, expandido para 8 entidades com histórico auditável.",
        architecture: ["Admin API", "AWS SQS", "Worker", "DynamoDB State", "30+ Tenants"],
        tags: ["NestJS", "AWS SQS", "DynamoDB", "S3", "TypeScript"],
      },
      {
        id: "migration-orchestrator",
        index: "04",
        category: "data engineering · migrations",
        title: "Orquestrador de Migração v1 → v2",
        year: "2025",
        kind: "internal",
        summary:
          "Resolução automática de dependências entre 70+ tabelas para migrações críticas da plataforma White Label.",
        problem:
          "Migrações entre a arquitetura v1 e v2 exigiam execução manual na ordem correta das chaves estrangeiras, elevando tempo e chance de erro humano.",
        solution:
          "Orquestrador com mapeamento de 70+ tabelas e resolução automática da ordem de execução por grafo de dependências usando TypeScript, PostgreSQL e TypeORM.",
        impact:
          "Mais de 40 minutos economizados em cada ciclo de migração, eliminando passos manuais sujeitos a falhas.",
        architecture: ["Schema Map (70+)", "Dependency Graph", "Batch Runner", "Validation", "v2 DB"],
        tags: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "API REST"],
      },
      {
        id: "realtime-chat",
        index: "05",
        category: "websocket · alta disponibilidade",
        title: "Chat Real-time Microservice",
        year: "2024",
        kind: "oss",
        summary:
          "Microsserviço de comunicação em tempo real com Socket.io, Redis multi-cluster, Kafka e MongoDB para milhares de conexões.",
        problem:
          "Suportar crescimento de conexões simultâneas em tempo real sem degradar a latência de entrega nem perder mensagens entre instâncias.",
        solution:
          "Arquitetura distribuída combinando Socket.io com adaptador Redis para sincronização entre clusters, Kafka para processamento assíncrono resiliente e MongoDB via Prisma.",
        impact:
          "Redução de 40% na latência de entrega de mensagens mantendo estabilidade sob milhares de conexões simultâneas.",
        architecture: ["Clients", "Socket.io Cluster", "Redis Pub/Sub", "Kafka", "MongoDB"],
        tags: ["WebSocket", "Socket.io", "Redis", "Kafka", "MongoDB", "Prisma"],
        link: "https://github.com/andersonzero0/websocket-multiclusters-redis",
      },
      {
        id: "we-stand-qualitare",
        index: "06",
        category: "fullstack · digitalização",
        title: "Plataformas We Stand & Qualitare",
        year: "2024",
        kind: "internal",
        summary:
          "Digitalização de 10+ processos manuais (We Stand) e automação de 80% da operação de um haras em 7+ módulos (Qualitare).",
        problem:
          "Operações críticas dependiam de planilhas soltas e WhatsApp, gerando retrabalho, baixa visibilidade financeira e erros de controle.",
        solution:
          "Backends em NestJS, PostgreSQL e TypeORM com frontend Angular — cobrindo negociação, contratos e pagamentos (We Stand) e gestão de animais, treinadores, competições e financeiro (Qualitare).",
        impact:
          "10+ fluxos centralizados na We Stand e 80% de automação operacional na Qualitare em mais de 7 módulos integrados.",
        architecture: ["Angular Web", "NestJS REST API", "Domain Modules (7+)", "TypeORM", "PostgreSQL"],
        tags: ["NestJS", "Angular", "PostgreSQL", "TypeORM", "REST API"],
      },
    ],
  },
  activity: {
    index: "02 // CÓDIGO ABERTO & RITMO",
    title: "Atividade no GitHub",
    subtitle: "Histórico real dos últimos 12 meses em github.com/andersonzero0.",
    loading: "Carregando contribuições...",
    fallbackNotice: "Exibindo dados simulados (API do GitHub indisponível no momento).",
    less: "Menos",
    more: "Mais",
    stats: {
      total: "Contribuições",
      activeDays: "Dias ativos",
      bestDay: "Melhor dia",
      weeklyAvg: "Média / semana",
    },
    tooltipContributions: "contribuições",
  },
  experience: {
    index: "03 // CHANGELOG DE CARREIRA",
    title: "Experiência",
    subtitle: "Trajetória focada em plataforma White Label, observabilidade, mensageria e sistemas escaláveis.",
    groups: [
      {
        company: "Teddy Open Finance",
        location: "São Bernardo do Campo, SP · Remoto",
        totalDuration: "1 ano 2 meses",
        roles: [
          {
            title: "Engenheiro de Software Backend II",
            period: "Nov 2025 – Mai 2026",
            duration: "7 meses",
            summary:
              "Promovido internamente após 8 meses. Passei de implementar features de plataforma para projetar infraestrutura de observabilidade e replicação para toda a plataforma White Label.",
            bullets: [
              "Auditoria distribuída capturando 4 tipos de eventos (HTTP, entidade, contexto e banco), reduzindo MTTR para ~15 min (15k+ usuários).",
              "Centralização de 4 microsserviços em pipeline analítico único (SQS FIFO → Kinesis Firehose → S3 → Athena).",
              "Replicação lógica WAL/pgoutput em ~30 bases multi-tenant com eleição de líder e registro dinâmico via DynamoDB/SSM.",
            ],
            stack: ["Node.js", "NestJS", "AWS SQS FIFO", "Kinesis", "S3", "Athena", "DynamoDB", "SSM"],
          },
          {
            title: "Engenheiro de Software Backend I",
            period: "Abr 2025 – Nov 2025",
            duration: "8 meses",
            summary:
              "Desenvolvimento de APIs REST e operações críticas para plataforma financeira White Label multi-tenant.",
            bullets: [
              "Orquestrador de migração v1 → v2 com resolução automática de dependências entre 70+ tabelas (40+ min economizados por ciclo).",
              "Sistema de propagação multi-tenant (AWS SQS + DynamoDB) para 30+ tenants e 8 entidades, reduzindo ~2h para minutos.",
            ],
            stack: ["TypeScript", "NestJS", "PostgreSQL", "TypeORM", "AWS SQS", "DynamoDB", "S3"],
          },
        ],
      },
      {
        company: "StageTree",
        location: "Ceará, Brasil",
        totalDuration: "1 ano 9 meses",
        roles: [
          {
            title: "Desenvolvedor Fullstack",
            period: "Ago 2023 – Abr 2025",
            duration: "1 ano 9 meses",
            summary:
              "Atuação ponta a ponta em microsserviço de comunicação real-time e digitalização completa de plataformas de gestão (We Stand e Qualitare).",
            bullets: [
              "Microsserviço de chat real-time com WebSocket, Redis e Kafka: milhares de conexões simultâneas e -40% na latência de entrega.",
              "We Stand: 10+ processos migrados de planilhas/WhatsApp para plataforma web com negociação, contratos e pagamentos.",
              "Qualitare: automação de 80% da operação de um haras em 7+ módulos integrados (financeiro, animais, treinadores e competições).",
            ],
            stack: ["Node.js", "NestJS", "Redis", "Kafka", "MongoDB", "PostgreSQL", "Angular", "Prisma"],
          },
        ],
      },
    ],
  },
  stack: {
    index: "04 // COMPETÊNCIAS & BASE",
    title: "Stack técnica",
    subtitle: "Ferramentas que uso diariamente para projetar, testar e operar serviços em produção.",
    groups: [
      {
        name: "Linguagens & Core",
        items: ["TypeScript", "JavaScript", "Node.js", "SQL", "NoSQL"],
      },
      {
        name: "Frameworks & APIs",
        items: ["NestJS", "Express", "REST API", "WebSocket / Socket.io", "React", "Next.js", "Angular"],
      },
      {
        name: "Dados & Mensageria",
        items: ["PostgreSQL", "WAL / pgoutput", "MongoDB", "Redis", "DynamoDB", "Kafka", "TypeORM", "Prisma"],
      },
      {
        name: "AWS & Observabilidade",
        items: ["SQS / FIFO", "S3", "Kinesis Firehose", "Athena", "Lambda", "SNS", "SSM", "EC2", "OpenTelemetry", "Docker"],
      },
      {
        name: "Arquitetura & Qualidade",
        items: ["Clean Architecture", "SOLID", "Event-Driven", "System Design", "TDD", "Jest", "Design Patterns", "CI/CD"],
      },
    ],
    educationTitle: "Formação acadêmica",
    education: [
      {
        school: "Gran Faculdade",
        degree: "Bacharelado em Ciência da Computação",
        period: "Mar 2024 – Mar 2027",
      },
      {
        school: "EEEP Walter Ramos de Araújo",
        degree: "Informática, Desenvolvimento Web e de Software (POO & Hardware)",
        period: "Jan 2021 – Dez 2023",
      },
    ],
    certificationsTitle: "Certificações",
    certifications: [
      "System Design",
      "AWS Academy Graduate — Cloud Foundations",
      "AWS Lambda: Escreva código sem se preocupar com infra",
      "Amazon EC2: Alta disponibilidade e escalabilidade",
      "Back-End Developer / Information Technology Manager",
    ],
  },
  footer: {
    index: "05 // CONTATO",
    title: "Vamos construir sistemas confiáveis juntos.",
    availabilityNote:
      "Disponível para posições Backend Pleno/Sênior — Remoto ou Presencial/Híbrido em Fortaleza e região, Ceará.",
    copyEmail: "Copiar e-mail",
    copied: "Copiado!",
    builtWith: "React · TypeScript · Tailwind · Halftone Engine",
    rights: "Anderson Viana. Todos os direitos reservados.",
    backToTop: "Voltar ao topo ↑",
  },
  command: {
    title: "Paleta de comandos",
    sections: "Navegação",
    projects: "Cases técnicos",
    preferences: "Idioma & Tema",
    actions: "Ações rápidas",
    switchLight: "Ativar modo claro (Papel)",
    switchDark: "Ativar modo escuro (Grafite)",
    copyEmail: "Copiar anderson11viana@gmail.com",
    openBlog: "Abrir blog",
    openCv: "Abrir currículo (PDF)",
    empty: "Nenhum comando encontrado.",
    shortcutHint: "Atalho ⌘K / Ctrl+K",
  },
};
