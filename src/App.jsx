import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CodeExplorerSection } from './components/CodeExplorerSection';
import { SkillsAndCredentials } from './components/SkillsAndCredentials';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/MotionPrimitives';

export function App() {
  const [dark, setDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4EE] text-[#11131A] transition-colors dark:bg-[#07080D] dark:text-[#F3F1EA]">
        <ScrollProgressBar />
        <Navbar
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main>
          <Hero />
          <ExperienceSection />
          <ProjectsSection />
          <CodeExplorerSection />
          <SkillsAndCredentials />
        </main>
        <Footer />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
