import { motion } from 'framer-motion';

export const CreativeSide = () => {
  return (
    <section className="py-24 md:py-32 bg-brand-surface">
      <div className="container-max mx-auto px-6 md:px-16">
        
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full md:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">Creative Side</h2>
            <div className="w-16 h-1 bg-brand-plum rounded-full opacity-50 mb-8"></div>
            
            <p className="text-xl text-brand-charcoal/80 font-light mb-6">
              With over 2 years of experience in video editing, I merge technical proficiency with a keen eye for visual storytelling.
            </p>
            <p className="text-brand-charcoal/70 mb-10">
              Beyond writing code, I enjoy exploring digital content creation and social media management. This creative perspective helps me understand user engagement and the importance of polished, intuitive interfaces.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {['Video Editing', 'Digital Content', 'Social Media', 'Visual Communication'].map((tag, i) => (
                <span key={i} className="px-4 py-2 bg-brand-gray text-brand-charcoal text-sm font-medium rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full md:w-1/2 relative"
          >
            {/* Elegant abstract representation of creativity */}
            <div className="aspect-square md:aspect-4/3 rounded-3xl bg-brand-surface/50 backdrop-blur-xl border border-brand-outline/50 p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_0_40px_rgba(139,94,102,0.15)] hover:border-brand-plum/40 transition-all duration-700">
              <div className="absolute inset-0 bg-linear-to-br from-brand-surface/40 to-transparent z-0 pointer-events-none"></div>
              
              <div className="relative z-10 w-24 h-24 rounded-full bg-brand-plum/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-700">
                <svg className="w-10 h-10 text-brand-plum" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              
              <h3 className="font-serif text-2xl text-brand-charcoal mb-2">Visual Storytelling</h3>
              <p className="text-brand-charcoal/60 text-sm max-w-xs">
                A showcase of digital content and edited videos would be presented here.
              </p>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-brand-plum/20 rounded-tr-xl"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-brand-plum/20 rounded-bl-xl"></div>
            </div>
          </motion.div>
          
        </div>

      </div>
    </section>
  );
};
