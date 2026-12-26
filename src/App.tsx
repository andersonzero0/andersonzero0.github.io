import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/i18n";
import { ProjectCase } from "@/i18n/types";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { GithubActivity } from "@/components/github-activity";
import { Experiences } from "@/components/experiences";
import { CoreStack } from "@/components/core-stack";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-200">
      <Header onOpenCommand={() => setCommandOpen(true)} />

      <main>
        {/* Full-bleed obsidian poster hero + bridging architecture inspector */}
        <section id="hero" className="pb-14 sm:pb-20">
          <Hero onSelectProject={setSelectedProject} />
        </section>

        {/* Crisp white reading canvas: Selected Work + Authentic GitHub & Experience */}
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 pb-16 pt-2 lg:grid-cols-12 lg:gap-12 lg:pb-24">
            <section id="projects" className="lg:col-span-6">
              <Projects
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
            </section>

            <div className="flex flex-col gap-12 lg:col-span-6 lg:gap-14">
              <section id="activity">
                <GithubActivity />
              </section>

              <section id="experience">
                <Experiences />
              </section>
            </div>
          </div>

          <section id="stack" className="border-t border-hairline pb-20 pt-14 sm:pb-24 sm:pt-16">
            <CoreStack />
          </section>
        </div>
      </main>

      <Footer />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <PortfolioShell />
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
