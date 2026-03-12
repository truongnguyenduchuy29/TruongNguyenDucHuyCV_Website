import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIProjects from './components/AIProjects';
import Experience from './components/Experience';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ParticleCanvas from './components/ParticleCanvas';
import ScrollProgress from './components/ScrollProgress';
import { useGlobalEffects } from './hooks/useGlobalEffects';

function App() {
  useGlobalEffects();

  return (
    <div className="min-h-screen bg-slate-950">
      <ParticleCanvas />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AIProjects />
      <Experience />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
