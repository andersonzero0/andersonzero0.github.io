import { useI18n } from "@/i18n";

export function CoreStack() {
  const { t, locale } = useI18n();
  const isCjk = locale === "zh-CN" || locale === "ja";

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
      {/* Stack matrix */}
      <div className="lg:col-span-6">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2
            className={`font-display font-medium tracking-[-0.02em] text-ink ${
              isCjk ? "text-xl sm:text-2xl" : "text-[24px] leading-tight sm:text-[26px]"
            }`}
          >
            {t.stack.title}
          </h2>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {t.stack.groups.map((group) => (
            <div
              key={group.name}
              className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[150px_1fr] sm:gap-5"
            >
              <h3 className="font-mono text-[11px] text-ink-soft">
                {group.name}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-ink">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-6 lg:gap-8">
        <div>
          <h3 className="mb-4 font-display text-[19px] font-medium tracking-[-0.015em] text-ink">
            {t.stack.educationTitle}
          </h3>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {t.stack.education.map((edu) => (
              <li key={edu.school} className="space-y-1 py-3.5">
                <div className="text-[13.5px] font-medium text-ink">
                  {edu.school}
                </div>
                <p className="text-[12.5px] leading-snug text-ink-muted">
                  {edu.degree}
                </p>
                <div className="tabular-nums font-mono text-[10.5px] text-ink-soft">
                  {edu.period}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-[19px] font-medium tracking-[-0.015em] text-ink">
            {t.stack.certificationsTitle}
          </h3>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {t.stack.certifications.map((cert) => (
              <li
                key={cert}
                className="py-2.5 text-[12.5px] leading-snug text-ink-muted"
              >
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
