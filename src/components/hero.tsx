import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Check, Users } from "lucide-react";
import { useI18n } from "@/i18n";
import { ProjectCase } from "@/i18n/types";
import { ArchitectureDiagram } from "@/components/architecture-diagram";

const EMAIL = "anderson11viana@gmail.com";

const INSPECTOR_IDS = [
  "audit-pipeline",
  "wal-replication",
  "tenant-propagation",
  "realtime-chat",
] as const;

const INSPECTOR_STATS: Record<string, { primary: string; secondary: string }> = {
  "audit-pipeline": { primary: "~15m MTTR", secondary: "15k+ users" },
  "wal-replication": { primary: "~30 DBs", secondary: "pgoutput CDC" },
  "tenant-propagation": { primary: "2h → min", secondary: "30+ tenants" },
  "realtime-chat": { primary: "-40% latency", secondary: "Redis + Kafka" },
};

interface HeroProps {
  onSelectProject: (project: ProjectCase) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const { t, locale } = useI18n();
  const [activeId, setActiveId] = useState<string>("audit-pipeline");
  const [copied, setCopied] = useState(false);

  const isCjk = locale === "zh-CN" || locale === "ja";
  const featured = t.projects.items.filter((p) =>
    INSPECTOR_IDS.includes(p.id as (typeof INSPECTOR_IDS)[number])
  );
  const currentProject =
    featured.find((p) => p.id === activeId) ?? t.projects.items[0];
  const stats = INSPECTOR_STATS[activeId] ?? INSPECTOR_STATS["audit-pipeline"];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="relative">
      {/* Full-bleed obsidian poster band */}
      <div className="relative overflow-hidden bg-hero-bg text-hero-fg">
        <div className="mx-auto max-w-[1180px] px-5 pb-32 pt-10 sm:px-8 sm:pb-36 sm:pt-12 lg:pb-36 lg:pt-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left copy stack */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 space-y-5 lg:col-span-7"
            >
              <h1
                className={`poster-title font-display font-light uppercase text-hero-fg ${
                  isCjk
                    ? "text-[50px] leading-[1.12] sm:text-[64px] lg:text-[74px]"
                    : "text-[64px] leading-[0.88] tracking-[-0.025em] sm:text-[88px] lg:text-[108px]"
                }`}
              >
                Anderson
                <br />
                Viana
              </h1>

              <p className="max-w-[500px] text-[15px] leading-[1.65] text-hero-muted sm:text-[16px]">
                {t.hero.sub}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-10 items-center gap-2 rounded bg-hero-fg px-5 text-[13.5px] font-medium text-hero-bg transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check size={14} />
                      <span>{t.hero.emailCopied}</span>
                    </>
                  ) : (
                    <span>{t.hero.ctaPrimary}</span>
                  )}
                </button>

                <a
                  href="./curriculo.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-hero-fg underline decoration-hero-muted/50 underline-offset-[5px] transition-colors hover:decoration-ochre-bright"
                >
                  {t.hero.ctaSecondary} ({t.hero.ctaCvNote}) ↗
                </a>

                <a
                  href="https://andersonzero0.github.io/blog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-hero-muted underline decoration-hero-hairline underline-offset-[5px] transition-colors hover:text-hero-fg hover:decoration-hero-fg"
                >
                  {t.nav.blog} ↗
                </a>

                <a
                  href="https://github.com/andersonzero0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-hero-muted underline decoration-hero-hairline underline-offset-[5px] transition-colors hover:text-hero-fg hover:decoration-hero-fg"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/andersonvianaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-hero-muted underline decoration-hero-hairline underline-offset-[5px] transition-colors hover:text-hero-fg hover:decoration-hero-fg"
                >
                  LinkedIn ↗
                </a>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? t.hero.emailCopied : ""}
              </span>
            </motion.div>

            {/* Right golden-ochre classical bust seamlessly integrated into obsidian ground */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:col-span-5 lg:justify-end lg:self-end"
            >
              <img
                src="./art/bust-ochre-dark.png"
                alt="Classical marble bust rendered in golden-ochre halftone dots"
                className="h-auto w-full max-w-[285px] select-none object-contain brightness-110 contrast-105 sm:max-w-[340px] lg:-mb-10 lg:max-w-[390px]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Elevated native-light architecture panel bridging dark hero into crisp white section */}
      <div className="relative z-20 mx-auto -mt-24 max-w-[920px] px-4 sm:-mt-28 sm:px-8">
        <div className="overflow-hidden rounded-xl border border-hairline bg-paper shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          {/* Clean window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-ink-muted">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <Activity size={12} className="text-ochre" />
                {stats.primary}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={12} className="text-ink-soft" />
                {stats.secondary}
              </span>
            </div>
          </div>

          {/* Interactive architecture switcher tabs */}
          <div
            role="tablist"
            aria-label="Production architecture inspector"
            className="flex items-center gap-1 overflow-x-auto border-b border-hairline px-3 py-2 sm:px-5"
          >
            {featured.map((proj) => {
              const active = proj.id === activeId;
              return (
                <button
                  key={proj.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(proj.id)}
                  className={`whitespace-nowrap rounded-sm px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "bg-surface-subtle font-medium text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {proj.title}
                </button>
              );
            })}
          </div>

          {/* Live diagram view */}
          <div className="px-4 py-6 sm:px-8 sm:py-8">
            <ArchitectureDiagram projectId={activeId} />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <p className="max-w-xl text-[13px] text-ink-muted">
                {currentProject.summary}
              </p>
              <button
                type="button"
                onClick={() => onSelectProject(currentProject)}
                className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ochre hover:decoration-ochre"
              >
                <span>{t.projects.viewCase}</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
