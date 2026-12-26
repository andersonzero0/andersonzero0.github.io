import { useState } from "react";
import { Check } from "lucide-react";
import { useI18n } from "@/i18n";
import { useTheme } from "@/lib/theme";

const EMAIL = "anderson11viana@gmail.com";

export function Footer() {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();
  const isCjk = locale === "zh-CN" || locale === "ja";

  const pegasusUpperSrc =
    theme === "dark"
      ? "./art/pegasus-crimson-dark.png"
      : "./art/pegasus-crimson-light.png";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: Math.max(0, el.offsetTop - 64), behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-paper [--cut:110px] sm:[--cut:130px] lg:[--cut:136px]"
    >
      <div className="relative">
        {/* Deep crimson closing band starting strictly at y = var(--cut) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[var(--cut)] bg-footer-bg"
        />

        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
          {/* items-start guarantees the Pegasus wrapper always starts at y = 0, locking the clip-path seam to top-[var(--cut)] */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex justify-center lg:col-span-5 lg:justify-start">
              <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[460px]">
                <div
                  className="relative aspect-[780/675] w-full select-none"
                  role="img"
                  aria-label="Winged Pegasus sculpture rendered in halftone dots crossing from paper into deep crimson"
                >
                  <img
                    src={pegasusUpperSrc}
                    alt=""
                    aria-hidden="true"
                    style={{ clipPath: "inset(0 0 calc(100% - var(--cut)) 0)" }}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                  />
                  <img
                    src="./art/pegasus-ivory.png"
                    alt=""
                    aria-hidden="true"
                    style={{ clipPath: "inset(var(--cut) 0 0 0)" }}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Crimson band content */}
            <div className="flex flex-col justify-between gap-7 pb-8 pt-1 text-footer-fg lg:col-span-7 lg:h-full lg:pb-8 lg:pt-[calc(var(--cut)+2.25rem)]">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div className="space-y-3.5">
                  <h2
                    className={`font-display font-medium text-footer-fg ${
                      isCjk
                        ? "text-2xl leading-[1.3] sm:text-3xl"
                        : "text-3xl leading-[1.05] tracking-[-0.02em] sm:text-[38px]"
                    }`}
                  >
                    {t.footer.title}
                  </h2>

                  <p className="max-w-md text-[13.5px] leading-relaxed text-footer-muted">
                    {EMAIL} · +55 85 98139-3882
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex h-10 items-center gap-2 rounded bg-footer-fg px-5 text-[13px] font-medium text-footer-bg transition-opacity hover:opacity-90"
                    >
                      {copied ? (
                        <>
                          <Check size={14} />
                          <span>{t.footer.copied}</span>
                        </>
                      ) : (
                        <span>{t.footer.copyEmail}</span>
                      )}
                    </button>

                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-[13px] text-footer-fg underline decoration-footer-muted/60 underline-offset-4 transition-colors hover:decoration-footer-fg"
                    >
                      mailto ↗
                    </a>
                  </div>
                </div>

                {/* Right utility links */}
                <nav
                  aria-label="Footer"
                  className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-footer-muted sm:flex-col sm:items-end sm:gap-y-1.5"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo("projects")}
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    {t.nav.projects}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("experience")}
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    {t.nav.experience}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("stack")}
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    {t.nav.stack}
                  </button>
                  <a
                    href="https://andersonzero0.github.io/blog/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    {t.nav.blog} ↗
                  </a>
                  <a
                    href="https://github.com/andersonzero0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/andersonvianaa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-footer-fg hover:decoration-footer-fg"
                  >
                    LinkedIn ↗
                  </a>
                </nav>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-footer-fg/15 pt-4 font-mono text-[11px] text-footer-muted">
                <span>© {year} Anderson Viana</span>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="transition-colors hover:text-footer-fg"
                >
                  {t.footer.backToTop}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
