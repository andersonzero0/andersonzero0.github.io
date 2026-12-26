import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useI18n } from "@/i18n";
import { LOCALES } from "@/i18n/types";
import { useTheme } from "@/lib/theme";

interface HeaderProps {
  onOpenCommand: () => void;
}

export function Header({ onOpenCommand }: HeaderProps) {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  const navItems = [
    { id: "projects", label: t.nav.projects },
    { id: "experience", label: t.nav.experience },
    { id: "stack", label: t.nav.stack },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const isBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;
      if (isBottom) {
        setActiveId("contact");
        return;
      }
      const ids = ["hero", "projects", "activity", "experience", "stack", "contact"];
      const pos = window.scrollY + 180;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && pos >= el.offsetTop) {
          setActiveId(ids[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: Math.max(0, el.offsetTop - 64), behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-paper">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("hero");
          }}
          className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em] text-ink transition-opacity hover:opacity-70"
        >
          Anderson Viana
        </a>

        {/* Primary nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.id);
              }}
              className={`whitespace-nowrap text-[13px] transition-colors ${
                activeId === item.id
                  ? "font-medium text-ink underline decoration-ink underline-offset-[21px]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://andersonzero0.github.io/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-[13px] text-ink-muted transition-colors hover:text-ink"
          >
            {t.nav.blog} ↗
          </a>
        </nav>

        {/* Locale switcher + quiet utilities */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div
            role="group"
            aria-label="Language"
            className="hidden items-center text-[11.5px] font-medium lg:flex"
          >
            {LOCALES.map((loc, idx) => (
              <span key={loc.code} className="inline-flex items-center">
                {idx > 0 && (
                  <span className="mx-1.5 text-hairline-strong" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLocale(loc.code)}
                  aria-pressed={locale === loc.code}
                  className={`transition-colors ${
                    locale === loc.code
                      ? "text-ink underline decoration-ink underline-offset-4"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {loc.short}
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={t.command.title}
            className="hidden rounded-sm border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink sm:inline-flex"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface hover:text-ink"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href="./curriculo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap font-mono text-[11px] text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ochre hover:decoration-ochre sm:inline-block"
          >
            {t.nav.cv} ↗
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink hover:bg-surface md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-hairline bg-paper px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="text-sm font-medium text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://andersonzero0.github.io/blog/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-ink"
            >
              {t.nav.blog} ↗
            </a>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4 text-xs">
              <div className="flex items-center">
                {LOCALES.map((loc, idx) => (
                  <span key={loc.code} className="inline-flex items-center">
                    {idx > 0 && (
                      <span className="mx-1.5 text-hairline-strong" aria-hidden="true">
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      className={
                        locale === loc.code
                          ? "font-semibold text-ink underline underline-offset-4"
                          : "text-ink-soft"
                      }
                    >
                      {loc.short}
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 font-mono">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCommand();
                  }}
                  className="text-ink-muted underline underline-offset-4"
                >
                  ⌘K
                </button>
                <a
                  href="./curriculo.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4"
                >
                  {t.nav.cv}.pdf ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
