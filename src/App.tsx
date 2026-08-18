
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { EducationTimeline } from './components/EducationTimeline';
import { SkillGroups } from './components/SkillGroups';
import { Leadership } from './components/Leadership';
import { CreativeSide } from './components/CreativeSide';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

import { Marquee } from './components/Marquee';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <div className="min-h-screen bg-brand-ivory text-brand-charcoal font-sans selection:bg-brand-plum/20 selection:text-brand-charcoal transition-colors duration-300">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <EducationTimeline />
        <SkillGroups />
        <Leadership />
        <CreativeSide />
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
    </div>
  );
}

export default App;
