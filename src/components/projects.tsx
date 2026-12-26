import { ArrowUpRight, Lock } from "lucide-react";
import { useI18n } from "@/i18n";
import { ProjectCase } from "@/i18n/types";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProjectsProps {
  selectedProject: ProjectCase | null;
  onSelectProject: (project: ProjectCase | null) => void;
}

export function Projects({ selectedProject, onSelectProject }: ProjectsProps) {
  const { t, locale } = useI18n();
  const isCjk = locale === "zh-CN" || locale === "ja";

  const featured = t.projects.items.slice(0, 2);
  const additional = t.projects.items.slice(2);

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          className={`font-display font-medium tracking-[-0.02em] text-ink ${
            isCjk ? "text-xl sm:text-2xl" : "text-[26px] leading-tight sm:text-[28px]"
          }`}
        >
          {t.projects.title}
        </h2>
        <span className="tabular-nums font-mono text-[11px] text-ink-soft">
          {t.projects.items.length}
        </span>
      </div>

      {/* Featured alternating architecture cards — mirrors Direction A */}
      <div className="space-y-4">
        {featured.map((project, idx) => {
          const diagramOnRight = idx % 2 === 0;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group grid w-full grid-cols-1 overflow-hidden rounded-lg border border-hairline bg-paper text-left transition-colors hover:border-hairline-strong sm:grid-cols-12"
            >
              <div
                className={`flex flex-col justify-between gap-4 p-5 sm:col-span-6 ${
                  diagramOnRight ? "sm:order-1" : "sm:order-2"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-ink-soft">
                    <span className="truncate">{project.category}</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-crimson">
                    {project.title}
                  </h3>
                  <p className="line-clamp-3 text-[13px] leading-[1.55] text-ink-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors group-hover:text-crimson group-hover:decoration-crimson">
                  <span>{t.projects.viewCase}</span>
                  <ArrowUpRight size={12} />
                </div>
              </div>

              <div
                className={`flex min-h-[150px] items-center bg-surface sm:col-span-6 ${
                  diagramOnRight
                    ? "border-t border-hairline sm:order-2 sm:border-l sm:border-t-0"
                    : "border-t border-hairline sm:order-1 sm:border-r sm:border-t-0"
                }`}
              >
                <ArchitectureDiagram projectId={project.id} compact />
              </div>
            </button>
          );
        })}
      </div>

      {/* Compact index for the remaining production systems & OSS */}
      <div className="divide-y divide-hairline border-y border-hairline">
        {additional.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group flex w-full items-start justify-between gap-4 py-3.5 text-left transition-colors hover:bg-surface/60 sm:px-2"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[14px] font-medium text-ink transition-colors group-hover:text-crimson">
                  {project.title}
                </span>
                {project.kind === "oss" && (
                  <span className="rounded-sm bg-ochre-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-ochre">
                    {t.projects.badgeOss}
                  </span>
                )}
              </div>
              <p className="line-clamp-1 text-[12.5px] text-ink-muted">
                {project.summary}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 pt-0.5 font-mono text-[11px] text-ink-soft">
              <span className="tabular-nums">{project.year}</span>
              <span
                className="text-ink transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-crimson"
                aria-hidden="true"
              >
                {project.kind === "oss" ? "↗" : "→"}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Case Study Dialog with full vector architecture flow */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) onSelectProject(null);
        }}
      >
        <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto border-hairline bg-paper p-6 text-ink sm:p-8">
          {selectedProject && (
            <div className="space-y-6">
              <DialogHeader className="space-y-2 border-b border-hairline pb-5 text-left">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-soft">
                  <span className="tabular-nums">{selectedProject.year}</span>
                  <span>·</span>
                  <span>{selectedProject.category}</span>
                </div>
                <DialogTitle
                  className={`poster-title font-display text-3xl font-light uppercase text-ink sm:text-4xl ${
                    isCjk ? "text-2xl font-normal sm:text-3xl" : ""
                  }`}
                >
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-[14px] leading-relaxed text-ink-muted">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
                  {t.projects.dialog.architecture}
                </p>
                <div className="rounded-lg border border-hairline bg-surface px-4 py-5">
                  <ArchitectureDiagram projectId={selectedProject.id} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
                    {t.projects.dialog.problem}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
                    {t.projects.dialog.solution}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="border-l-2 border-ochre bg-ochre-soft/45 px-4 py-3">
                <h4 className="mb-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ochre">
                  {t.projects.dialog.impact}
                </h4>
                <p className="text-[14px] leading-relaxed text-ink">
                  {selectedProject.impact}
                </p>
              </div>

              <div className="font-mono text-[11.5px] text-ink-muted">
                {selectedProject.tags.join(" · ")}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                {selectedProject.link ? (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-ochre"
                  >
                    <span>{t.projects.sourceCode}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-soft">
                    <Lock size={12} />
                    <span>{t.projects.dialog.internalNote}</span>
                  </span>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
