import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-ivory">
      
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-brand-plum/10 blur-[100px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[45vw] h-[45vw] rounded-full bg-brand-charcoal/5 blur-[120px] animate-[pulse_12s_ease-in-out_infinite_2s]"></div>
      </div>

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-[60%] flex flex-col items-start"
          >
            <span className="text-brand-plum text-sm font-semibold tracking-[0.2em] uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-px bg-brand-plum"></span>
              Portfolio
            </span>
            
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] text-brand-charcoal mb-6 tracking-tight">
              SADIA ISLAM <br/> <span className="italic font-light text-brand-plum">JHUMUR</span>.
            </h1>
            
            <p className="text-xl md:text-2xl font-serif italic text-brand-charcoal/70 max-w-lg mb-4">
              Technology, Creativity & Leadership.
            </p>
            
            <p className="text-lg text-brand-charcoal/60 max-w-lg mb-10 leading-relaxed font-light">
              {profile.positioningStatement}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a 
                href="#about"
                className="group relative w-full sm:w-auto text-center px-8 py-4 rounded-full text-sm font-medium bg-brand-charcoal text-brand-ivory hover:bg-brand-plum transition-all duration-300 overflow-hidden inline-flex justify-center items-center gap-2"
              >
                <span className="relative z-10">Explore My Journey</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-full text-sm font-medium border border-brand-charcoal/20 text-brand-charcoal hover:border-brand-plum hover:text-brand-plum transition-colors inline-flex justify-center items-center gap-2"
              >
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>
          
          {/* Visual Element / Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-[40%] flex justify-center relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 group">
              <div className="absolute inset-0 rounded-full border border-brand-charcoal/10 scale-105 group-hover:scale-110 group-hover:border-brand-plum/30 transition-all duration-700"></div>
              <div className="absolute inset-0 rounded-full border border-brand-plum/20 scale-110 group-hover:scale-115 transition-all duration-1000 rotate-45 group-hover:rotate-90"></div>
              
              <div className="absolute inset-0 bg-brand-charcoal rounded-full shadow-2xl overflow-hidden group-hover:shadow-brand-plum/20 transition-all duration-500">
                <img 
                  src="/photo.jpeg" 
                  alt="Sadia Islam Jhumur" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-brand-plum/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-multiply"></div>
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-brand-surface backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-brand-outline text-xs font-bold tracking-wider text-brand-charcoal flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-brand-plum animate-pulse"></div>
                B.Sc. CSE
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-4 bg-brand-surface backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-brand-outline text-xs font-bold tracking-wider text-brand-charcoal"
              >
                Campus Ambassador
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/50">Scroll</span>
        <div className="w-px h-12 bg-brand-charcoal/20 overflow-hidden relative">
          <motion.div 
            className="w-full h-1/2 bg-brand-plum absolute top-0"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
};
