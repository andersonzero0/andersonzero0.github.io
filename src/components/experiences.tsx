import { useI18n } from "@/i18n";

export function Experiences() {
  const { t, locale } = useI18n();
  const isCjk = locale === "zh-CN" || locale === "ja";

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          className={`font-display font-medium tracking-[-0.02em] text-ink ${
            isCjk ? "text-xl sm:text-2xl" : "text-[26px] leading-tight sm:text-[28px]"
          }`}
        >
          {t.experience.title}
        </h2>
        <span className="tabular-nums font-mono text-[11px] text-ink-soft">
          2023 – 2026
        </span>
      </div>

      {/* Crisp two-column chronological timeline matching Direction A */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
        {t.experience.groups.map((group) => (
          <div key={group.company} className="space-y-4">
            <div className="border-b border-hairline pb-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
                  {group.company}
                </h3>
                <span className="shrink-0 tabular-nums font-mono text-[10.5px] text-ink-soft">
                  {group.totalDuration}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10.5px] text-ink-soft">
                {group.location}
              </p>
            </div>

            <div className="space-y-5 border-l border-hairline pl-4">
              {group.roles.map((role) => (
                <article key={role.title} className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full border border-hairline-strong bg-paper"
                  />
                  <div>
                    <h4 className="text-[13.5px] font-medium leading-snug text-ink">
                      {role.title}
                    </h4>
                    <div className="mt-0.5 tabular-nums font-mono text-[10.5px] text-ink-soft">
                      {role.period}
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.55] text-ink-muted">
                    {role.summary}
                  </p>

                  <ul className="space-y-1.5 text-[12px] leading-[1.5] text-ink-muted">
                    {role.bullets.slice(0, 3).map((bullet, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-hairline-strong" aria-hidden="true">
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
