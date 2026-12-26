import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n";

interface ContributionDay {
  date: string;
  count: number;
}

const USERNAME = "andersonzero0";

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function buildFallbackData(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (i * 2654435761) % 100;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const count =
      seed < (isWeekend ? 48 : 22) ? 0 : ((seed % (isWeekend ? 4 : 11)) + 1);
    days.push({ date: d.toISOString().split("T")[0], count });
  }
  return days;
}

export function GithubActivity() {
  const { t, locale } = useI18n();
  const [data, setData] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const isCjk = locale === "zh-CN" || locale === "ja";

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`
        );
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        if (!Array.isArray(json.contributions)) throw new Error("Invalid");
        const entries: ContributionDay[] = json.contributions.map(
          (item: { date: string; count: number }) => ({
            date: item.date,
            count: Number(item.count) || 0,
          })
        );
        if (!active) return;
        setData(entries);
        setTotal(
          json.total?.lastYear ??
            entries.reduce((acc, item) => acc + item.count, 0)
        );
        setIsFallback(false);
      } catch {
        if (!active) return;
        const fallback = buildFallbackData();
        setData(fallback);
        setTotal(fallback.reduce((acc, item) => acc + item.count, 0));
        setIsFallback(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => {
    const sliced = data.slice(-364);
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < sliced.length; i += 7) {
      cols.push(sliced.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  const monthLabels = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { month: "short" });
    let lastMonth = -1;
    let lastRenderedIdx = -10;
    return weeks.map((week, idx) => {
      const first = week[0];
      if (!first) return "";
      const date = new Date(`${first.date}T00:00:00`);
      const m = date.getMonth();
      if (m !== lastMonth) {
        lastMonth = m;
        if (idx - lastRenderedIdx >= 4 && idx < weeks.length - 2) {
          lastRenderedIdx = idx;
          return formatter.format(date).replace(".", "");
        }
      }
      return "";
    });
  }, [weeks, locale]);

  const activeDays = useMemo(
    () => data.filter((d) => d.count > 0).length,
    [data]
  );

  const cellBg: Record<0 | 1 | 2 | 3 | 4, string> = {
    0: "var(--gh-0)",
    1: "var(--gh-1)",
    2: "var(--gh-2)",
    3: "var(--gh-3)",
    4: "var(--gh-4)",
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          className={`font-display font-medium tracking-[-0.02em] text-ink ${
            isCjk ? "text-xl sm:text-2xl" : "text-[26px] leading-tight sm:text-[28px]"
          }`}
        >
          {t.activity.title}
        </h2>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-ink-soft underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
        >
          @{USERNAME} ↗
        </a>
      </div>

      <div className="rounded-lg border border-hairline bg-paper p-4 sm:p-5">
        <div className="overflow-x-auto pb-1">
          {loading ? (
            <div className="flex h-[98px] items-center font-mono text-xs text-ink-soft">
              {t.activity.loading}
            </div>
          ) : (
            <div className="min-w-[440px]">
              {/* Month markers */}
              <div className="mb-1.5 flex gap-[2px]">
                {monthLabels.map((label, idx) => (
                  <div
                    key={idx}
                    className="flex-1 overflow-visible whitespace-nowrap font-mono text-[9.5px] text-ink-soft"
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* 52-week ochre contribution grid */}
              <div className="flex gap-[2px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-1 flex-col gap-[2px]">
                    {week.map((day) => {
                      const lvl = getLevel(day.count);
                      return (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHovered(day)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(day)}
                          onBlur={() => setHovered(null)}
                          aria-label={`${day.date}: ${day.count} ${t.activity.tooltipContributions}`}
                          style={{ backgroundColor: cellBg[lvl] }}
                          className="aspect-square w-full min-w-[6px] rounded-[1px] transition-opacity hover:opacity-75"
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer metadata + legend */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 font-mono text-[10.5px]">
          <div className="min-h-[15px] text-ink-muted">
            {hovered ? (
              <span className="text-ochre">
                {hovered.date} — {hovered.count} {t.activity.tooltipContributions}
              </span>
            ) : (
              <span>
                <strong className="font-medium tabular-nums text-ink">
                  {total.toLocaleString(locale)}
                </strong>{" "}
                {t.activity.stats.total.toLowerCase()} ·{" "}
                <strong className="font-medium tabular-nums text-ink">
                  {activeDays.toLocaleString(locale)}
                </strong>{" "}
                {t.activity.stats.activeDays.toLowerCase()}
                {isFallback ? ` · ${t.activity.fallbackNotice}` : ""}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-ink-soft" aria-hidden="true">
            <span>{t.activity.less}</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                style={{ backgroundColor: cellBg[lvl] }}
                className="inline-block h-2.5 w-2.5 rounded-[1px]"
              />
            ))}
            <span>{t.activity.more}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
