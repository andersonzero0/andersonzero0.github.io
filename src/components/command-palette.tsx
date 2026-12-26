import { useEffect } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Copy,
  FileText,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useI18n } from "@/i18n";
import { LOCALES, ProjectCase } from "@/i18n/types";
import { useTheme } from "@/lib/theme";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: ProjectCase) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectProject,
}: CommandPaletteProps) {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const jump = (id: string) => {
    onOpenChange(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={t.command.title}>
      <CommandInput placeholder={t.nav.searchPlaceholder} />
      <CommandList>
        <CommandEmpty>{t.command.empty}</CommandEmpty>

        <CommandGroup heading={t.command.sections}>
          <CommandItem onSelect={() => jump("projects")}>
            <FolderGit2 className="text-crimson" />
            <span>{t.nav.projects}</span>
            <CommandShortcut>01</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => jump("activity")}>
            <GitBranch className="text-ochre" />
            <span>{t.nav.activity}</span>
            <CommandShortcut>02</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => jump("experience")}>
            <Briefcase className="text-ochre" />
            <span>{t.nav.experience}</span>
            <CommandShortcut>03</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => jump("stack")}>
            <Layers className="text-crimson" />
            <span>{t.nav.stack}</span>
            <CommandShortcut>04</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => jump("contact")}>
            <Mail className="text-ochre" />
            <span>{t.nav.contact}</span>
            <CommandShortcut>05</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t.command.projects}>
          {t.projects.items.map((project) => (
            <CommandItem
              key={project.id}
              onSelect={() => {
                onOpenChange(false);
                onSelectProject(project);
              }}
            >
              <span className="tabular-nums font-mono text-[10px] text-ink-soft">
                {project.index}
              </span>
              <span>{project.title}</span>
              <CommandShortcut>{project.year}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t.command.preferences}>
          <CommandItem
            onSelect={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              onOpenChange(false);
            }}
          >
            {theme === "dark" ? (
              <Sun className="text-ochre" />
            ) : (
              <Moon className="text-ink-muted" />
            )}
            <span>
              {theme === "dark" ? t.command.switchLight : t.command.switchDark}
            </span>
          </CommandItem>
          {LOCALES.map((loc) => (
            <CommandItem
              key={loc.code}
              onSelect={() => {
                setLocale(loc.code);
                onOpenChange(false);
              }}
            >
              <Globe className="text-ink-soft" />
              <span>{loc.label}</span>
              {locale === loc.code && (
                <CommandShortcut>●</CommandShortcut>
              )}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t.command.actions}>
          <CommandItem
            onSelect={async () => {
              try {
                await navigator.clipboard.writeText("anderson11viana@gmail.com");
              } catch {
                // ignore
              }
              onOpenChange(false);
            }}
          >
            <Copy className="text-ink-soft" />
            <span>{t.command.copyEmail}</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open(
                "https://andersonzero0.github.io/blog/",
                "_blank",
                "noopener,noreferrer"
              );
              onOpenChange(false);
            }}
          >
            <BookOpen className="text-ink-soft" />
            <span>{t.command.openBlog}</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-ink-soft" />
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open("./curriculo.pdf", "_blank", "noopener,noreferrer");
              onOpenChange(false);
            }}
          >
            <FileText className="text-ink-soft" />
            <span>{t.command.openCv}</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-ink-soft" />
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
