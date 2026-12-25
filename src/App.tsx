import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { ProjectsSection } from './components/ProjectsSection';
import { InsideProjects } from './components/InsideProjects';
import { GitHubSection } from './components/GitHubSection';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem } from './data/projects';

export function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <ProjectsSection onSelectProject={setActiveProject} />
        <InsideProjects onSelectProject={setActiveProject} />
        <GitHubSection />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

export default App;
