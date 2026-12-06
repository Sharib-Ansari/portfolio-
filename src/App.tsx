import { MotionConfig } from 'motion/react';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { About } from './components/sections/About';
import { CertificationsAchievements } from './components/sections/CertificationsAchievements';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Languages } from './components/sections/Languages';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';

function PortfolioShell() {
  return (
    <div className="relative min-h-screen text-text-primary">
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main id="main-content">
        <Hero />
        <div aria-hidden="true" className="divider-gradient mx-auto max-w-6xl" />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <CertificationsAchievements />
        <Languages />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}
