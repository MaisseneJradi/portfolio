import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { Hero } from "@/components/sections/hero/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects/projects";
import { ProjectDialogProvider } from "@/components/sections/projects/project-dialog";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { personJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProjectDialogProvider>
          <About />
          <Experience />
          <Projects />
        </ProjectDialogProvider>
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd() }} />
    </>
  );
}
