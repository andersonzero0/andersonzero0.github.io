import { TranslationContent } from "./types";

export const en: TranslationContent = {
  meta: {
    title: "Anderson Viana — Backend Software Engineer",
  },
  nav: {
    projects: "Work",
    activity: "Activity",
    experience: "Experience",
    stack: "Stack",
    contact: "Contact",
    blog: "Blog",
    cv: "CV",
    searchPlaceholder: "Jump to a section, case, or setting...",
    toggleTheme: "Toggle light/dark theme",
    openMenu: "Open navigation menu",
  },
  hero: {
    availability: "Open to Mid / Senior Backend roles",
    location: "Fortaleza, BR · Remote or Hybrid",
    headlineStart: "Systems engineered to scale",
    headlineAccent: "quietly.",
    headlineEnd: "",
    sub: "Backend Engineer with 3+ years shipping distributed, White Label, and multi-tenant systems in production. Node.js, NestJS, TypeScript, AWS, and PostgreSQL with a focus on observability and reliability.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "Download CV",
    ctaCvNote: "PT",
    figLabel: "FIG. 01",
    figCaption: "Bust · Ochre Halftone",
    roleTag: "BACKEND · DISTRIBUTED SYSTEMS",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
  },
  metrics: {
    label: "PRODUCTION IMPACT // PROFILE.PDF",
    items: [
      { value: "~15", unit: "min", caption: "Incident MTTR via audit stream + Athena" },
      { value: "2h → min", unit: "", caption: "Automated multi-tenant propagation" },
      { value: "70+", unit: "tables", caption: "Mapped by the v1 → v2 orchestrator" },
      { value: "30+", unit: "tenants", caption: "15k+ users under observability" },
      { value: "-40%", unit: "latency", caption: "Real-time chat with Redis & Kafka" },
    ],
  },
  projects: {
    index: "01 // ARCHITECTURE & CASES",
    title: "Selected work",
    subtitle:
      "Production systems covering distributed auditing, logical replication, critical migrations, and low-latency messaging. Select any entry to inspect its architecture flow.",
    badgeInternal: "Internal case",
    badgeOss: "Open Source",
    viewCase: "Inspect case",
    sourceCode: "Source code",
    pegLabel: "FIG. 02 · CRIMSON",
    pegTitle: "Systems in motion",
    pegDesc:
      "Two engraving inks on a single halftone grid — classical restraint paired with modern distributed infrastructure.",
    dialog: {
      problem: "Context & Problem",
      solution: "Technical Solution",
      impact: "Production Outcome",
      architecture: "Architecture Flow",
      stack: "Stack",
      internalNote: "Private enterprise system — source code is restricted under confidentiality.",
    },
    items: [
      {
        id: "audit-pipeline",
        index: "01",
        category: "observability · multi-tenant",
        title: "Distributed Audit Pipeline",
        year: "2026",
        kind: "internal",
        summary:
          "Unified operational visibility across 4 independent microservices and 15k+ users via SQS FIFO, Kinesis Firehose, S3, and Athena.",
        problem:
          "The platform lacked end-to-end traceability: investigating incidents required manually piecing together fragmented logs across 4 separate microservices.",
        solution:
          "Built a centralized audit pipeline capturing 4 event types (HTTP, entity, context, and database) with ordered delivery in SQS FIFO, ingestion via Kinesis Firehose, partitioned S3 storage, and SQL queries on Amazon Athena.",
        impact:
          "Reduced incident MTTR to ~15 minutes, replacing fragmented manual debugging across a platform serving 15k+ users.",
        architecture: ["4 Microservices", "SQS FIFO", "Kinesis Firehose", "Amazon S3", "Athena"],
        tags: ["NestJS", "AWS SQS FIFO", "Kinesis Firehose", "S3", "Athena", "CLS"],
      },
      {
        id: "wal-replication",
        index: "02",
        category: "cdc · postgres · multi-tenant",
        title: "WAL / pgoutput Logical Replication",
        year: "2026",
        kind: "internal",
        summary:
          "Zero-touch change-data monitoring across ~30 multi-tenant PostgreSQL databases using leader election via DynamoDB and SSM.",
        problem:
          "Capturing reliable data mutations across ~30 isolated tenant databases without manual intervention posed compliance and scaling risks.",
        solution:
          "Engineered a logical replication module powered by PostgreSQL WAL/pgoutput with leader election to avoid duplicate consumption and dynamic database discovery via AWS DynamoDB and SSM.",
        impact:
          "Scaled automated change tracking to ~30 tenant databases, strengthening critical compliance and Leads workflows.",
        architecture: ["PostgreSQL WAL", "pgoutput", "Leader Election", "DynamoDB / SSM", "Audit Stream"],
        tags: ["PostgreSQL", "WAL", "pgoutput", "DynamoDB", "AWS SSM", "Node.js"],
      },
      {
        id: "tenant-propagation",
        index: "03",
        category: "event-driven · white label",
        title: "Multi-Tenant Propagation",
        year: "2025",
        kind: "internal",
        summary:
          "Asynchronous replication of 8 entities across 30+ tenants using AWS SQS, DynamoDB, and S3 with full execution history.",
        problem:
          "Rolling out configuration and data updates across 30+ White Label tenants required a recurring manual workflow taking roughly 2 hours.",
        solution:
          "Designed an event-driven propagation service backed by AWS SQS queues, execution state and audit history in DynamoDB, and payload storage on S3.",
        impact:
          "Cut rollout time from ~2 hours to minutes across 8 entities and 30+ tenants with complete auditability.",
        architecture: ["Admin API", "AWS SQS", "Worker", "DynamoDB State", "30+ Tenants"],
        tags: ["NestJS", "AWS SQS", "DynamoDB", "S3", "TypeScript"],
      },
      {
        id: "migration-orchestrator",
        index: "04",
        category: "data engineering · migrations",
        title: "Backend Migration Orchestrator v1 → v2",
        year: "2025",
        kind: "internal",
        summary:
          "Automatic dependency resolution across 70+ tables for high-stakes White Label platform migrations.",
        problem:
          "Migrating data from v1 to v2 required carefully ordered manual execution honoring foreign-key dependencies, increasing cycle time and error risk.",
        solution:
          "Built an orchestrator mapping 70+ tables and automatically computing safe execution order from the dependency graph using TypeScript, PostgreSQL, and TypeORM.",
        impact:
          "Saved 40+ minutes on every migration cycle while eliminating error-prone manual runs.",
        architecture: ["Schema Map (70+)", "Dependency Graph", "Batch Runner", "Validation", "v2 DB"],
        tags: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "REST API"],
      },
      {
        id: "realtime-chat",
        index: "05",
        category: "websocket · high availability",
        title: "Real-time Chat Microservice",
        year: "2024",
        kind: "oss",
        summary:
          "High-concurrency messaging service using Socket.io, multi-cluster Redis, Kafka, and MongoDB.",
        problem:
          "Scaling concurrent real-time connections without degrading delivery latency or dropping messages across horizontally scaled nodes.",
        solution:
          "Distributed architecture pairing Socket.io with a Redis adapter for cross-cluster sync, Kafka for resilient async processing, and MongoDB via Prisma.",
        impact:
          "Achieved a 40% reduction in message delivery latency while sustaining thousands of simultaneous connections.",
        architecture: ["Clients", "Socket.io Cluster", "Redis Pub/Sub", "Kafka", "MongoDB"],
        tags: ["WebSocket", "Socket.io", "Redis", "Kafka", "MongoDB", "Prisma"],
        link: "https://github.com/andersonzero0/websocket-multiclusters-redis",
      },
      {
        id: "we-stand-qualitare",
        index: "06",
        category: "fullstack · digitalization",
        title: "We Stand & Qualitare Platforms",
        year: "2024",
        kind: "internal",
        summary:
          "Digitized 10+ manual workflows (We Stand) and automated 80% of equestrian farm operations across 7+ modules (Qualitare).",
        problem:
          "Core business operations relied on scattered spreadsheets and WhatsApp threads, creating manual overhead and poor financial visibility.",
        solution:
          "Delivered NestJS, PostgreSQL, and TypeORM backends with Angular web interfaces covering negotiation, contracts, and payments (We Stand) plus finance, animals, trainers, and competitions (Qualitare).",
        impact:
          "Centralized 10+ operational processes on We Stand and automated 80% of daily workflows across 7+ modules on Qualitare.",
        architecture: ["Angular Web", "NestJS REST API", "Domain Modules (7+)", "TypeORM", "PostgreSQL"],
        tags: ["NestJS", "Angular", "PostgreSQL", "TypeORM", "REST API"],
      },
    ],
  },
  activity: {
    index: "02 // OPEN SOURCE & CADENCE",
    title: "GitHub activity",
    subtitle: "Live contribution history over the last 12 months at github.com/andersonzero0.",
    loading: "Loading contributions...",
    fallbackNotice: "Showing fallback data (GitHub contributions API is temporarily unreachable).",
    less: "Less",
    more: "More",
    stats: {
      total: "Contributions",
      activeDays: "Active days",
      bestDay: "Best day",
      weeklyAvg: "Weekly avg",
    },
    tooltipContributions: "contributions",
  },
  experience: {
    index: "03 // CAREER CHANGELOG",
    title: "Experience",
    subtitle: "Track record spanning White Label fintech platforms, observability pipelines, and event-driven systems.",
    groups: [
      {
        company: "Teddy Open Finance",
        location: "São Bernardo do Campo, SP · Remote",
        totalDuration: "1 yr 2 mos",
        roles: [
          {
            title: "Backend Software Engineer II",
            period: "Nov 2025 – May 2026",
            duration: "7 mos",
            summary:
              "Promoted internally after 8 months, moving from platform feature delivery to designing observability and replication infrastructure across the White Label platform.",
            bullets: [
              "Built distributed auditing capturing 4 event types (HTTP, entity, context, database), cutting MTTR to ~15 min (15k+ users).",
              "Unified 4 independent microservices into a single analytics pipeline (SQS FIFO → Kinesis Firehose → S3 → Athena).",
              "Scaled WAL/pgoutput logical replication across ~30 multi-tenant databases with DynamoDB/SSM leader election.",
            ],
            stack: ["Node.js", "NestJS", "AWS SQS FIFO", "Kinesis", "S3", "Athena", "DynamoDB", "SSM"],
          },
          {
            title: "Backend Software Engineer I",
            period: "Apr 2025 – Nov 2025",
            duration: "8 mos",
            summary:
              "Built REST APIs and critical backend operations for a multi-tenant White Label fintech platform.",
            bullets: [
              "Migration orchestrator v1 → v2 resolving dependencies across 70+ tables (40+ min saved per cycle).",
              "Multi-tenant propagation (AWS SQS + DynamoDB) across 30+ tenants and 8 entities, reducing ~2h to minutes.",
            ],
            stack: ["TypeScript", "NestJS", "PostgreSQL", "TypeORM", "AWS SQS", "DynamoDB", "S3"],
          },
        ],
      },
      {
        company: "StageTree",
        location: "Ceará, Brazil",
        totalDuration: "1 yr 9 mos",
        roles: [
          {
            title: "Fullstack Developer",
            period: "Aug 2023 – Apr 2025",
            duration: "1 yr 9 mos",
            summary:
              "End-to-end delivery of a real-time chat microservice and full operational digitalization platforms (We Stand and Qualitare).",
            bullets: [
              "Real-time chat microservice with WebSocket, Redis, and Kafka: thousands of concurrent connections and 40% lower latency.",
              "We Stand: migrated 10+ spreadsheet/WhatsApp workflows into a centralized contracts & payments web platform.",
              "Qualitare: automated 80% of daily operations across 7+ integrated modules (finance, animals, trainers, competitions).",
            ],
            stack: ["Node.js", "NestJS", "Redis", "Kafka", "MongoDB", "PostgreSQL", "Angular", "Prisma"],
          },
        ],
      },
    ],
  },
  stack: {
    index: "04 // CAPABILITIES & FOUNDATION",
    title: "Technical stack",
    subtitle: "Tools used daily to architect, test, and run resilient backend systems in production.",
    groups: [
      {
        name: "Languages & Core",
        items: ["TypeScript", "JavaScript", "Node.js", "SQL", "NoSQL"],
      },
      {
        name: "Frameworks & APIs",
        items: ["NestJS", "Express", "REST API", "WebSocket / Socket.io", "React", "Next.js", "Angular"],
      },
      {
        name: "Data & Messaging",
        items: ["PostgreSQL", "WAL / pgoutput", "MongoDB", "Redis", "DynamoDB", "Kafka", "TypeORM", "Prisma"],
      },
      {
        name: "AWS & Observability",
        items: ["SQS / FIFO", "S3", "Kinesis Firehose", "Athena", "Lambda", "SNS", "SSM", "EC2", "OpenTelemetry", "Docker"],
      },
      {
        name: "Architecture & Quality",
        items: ["Clean Architecture", "SOLID", "Event-Driven", "System Design", "TDD", "Jest", "Design Patterns", "CI/CD"],
      },
    ],
    educationTitle: "Education",
    education: [
      {
        school: "Gran Faculdade",
        degree: "B.S. in Computer Science",
        period: "Mar 2024 – Mar 2027",
      },
      {
        school: "EEEP Walter Ramos de Araújo",
        degree: "IT, Web & Software Development (OOP & Hardware)",
        period: "Jan 2021 – Dec 2023",
      },
    ],
    certificationsTitle: "Certifications",
    certifications: [
      "System Design",
      "AWS Academy Graduate — Cloud Foundations",
      "AWS Lambda: Serverless code without managing infra",
      "Amazon EC2: High availability & scalability",
      "Back-End Developer / Information Technology Manager",
    ],
  },
  footer: {
    index: "05 // CONTACT",
    title: "Let’s build reliable systems together.",
    availabilityNote:
      "Available for Mid/Senior Backend roles — Remote or On-site/Hybrid in Fortaleza and region, Brazil.",
    copyEmail: "Copy email",
    copied: "Copied!",
    builtWith: "React · TypeScript · Tailwind · Halftone Engine",
    rights: "Anderson Viana. All rights reserved.",
    backToTop: "Back to top ↑",
  },
  command: {
    title: "Command palette",
    sections: "Navigation",
    projects: "Case studies",
    preferences: "Language & Theme",
    actions: "Quick actions",
    switchLight: "Switch to light mode (Paper)",
    switchDark: "Switch to dark mode (Charcoal)",
    copyEmail: "Copy anderson11viana@gmail.com",
    openBlog: "Open blog",
    openCv: "Open resume (PDF)",
    empty: "No matching command.",
    shortcutHint: "Shortcut ⌘K / Ctrl+K",
  },
};
