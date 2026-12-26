export type Locale = "pt-BR" | "en" | "zh-CN" | "ja";

export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: "pt-BR", label: "Português", short: "PT" },
  { code: "en", label: "English", short: "EN" },
  { code: "zh-CN", label: "简体中文", short: "中文" },
  { code: "ja", label: "日本語", short: "日本語" },
];

export interface ProjectCase {
  id: string;
  index: string;
  category: string;
  title: string;
  year: string;
  kind: "internal" | "oss";
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  architecture: string[];
  tags: string[];
  link?: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  duration: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface ExperienceGroup {
  company: string;
  location: string;
  totalDuration: string;
  roles: ExperienceRole[];
}

export interface TranslationContent {
  meta: {
    title: string;
  };
  nav: {
    projects: string;
    activity: string;
    experience: string;
    stack: string;
    contact: string;
    blog: string;
    cv: string;
    searchPlaceholder: string;
    toggleTheme: string;
    openMenu: string;
  };
  hero: {
    availability: string;
    location: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCvNote: string;
    figLabel: string;
    figCaption: string;
    roleTag: string;
    copyEmail: string;
    emailCopied: string;
  };
  metrics: {
    label: string;
    items: { value: string; unit: string; caption: string }[];
  };
  projects: {
    index: string;
    title: string;
    subtitle: string;
    badgeInternal: string;
    badgeOss: string;
    viewCase: string;
    sourceCode: string;
    pegLabel: string;
    pegTitle: string;
    pegDesc: string;
    dialog: {
      problem: string;
      solution: string;
      impact: string;
      architecture: string;
      stack: string;
      internalNote: string;
    };
    items: ProjectCase[];
  };
  activity: {
    index: string;
    title: string;
    subtitle: string;
    loading: string;
    fallbackNotice: string;
    less: string;
    more: string;
    stats: {
      total: string;
      activeDays: string;
      bestDay: string;
      weeklyAvg: string;
    };
    tooltipContributions: string;
  };
  experience: {
    index: string;
    title: string;
    subtitle: string;
    groups: ExperienceGroup[];
  };
  stack: {
    index: string;
    title: string;
    subtitle: string;
    groups: { name: string; items: string[] }[];
    educationTitle: string;
    education: { school: string; degree: string; period: string }[];
    certificationsTitle: string;
    certifications: string[];
  };
  footer: {
    index: string;
    title: string;
    availabilityNote: string;
    copyEmail: string;
    copied: string;
    builtWith: string;
    rights: string;
    backToTop: string;
  };
  command: {
    title: string;
    sections: string;
    projects: string;
    preferences: string;
    actions: string;
    switchLight: string;
    switchDark: string;
    copyEmail: string;
    openBlog: string;
    openCv: string;
    empty: string;
    shortcutHint: string;
  };
}
