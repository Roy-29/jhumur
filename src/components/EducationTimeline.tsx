
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export const EducationTimeline = () => {
  return (
    <section id="education" className="py-12 md:py-16 bg-brand-ivory">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">Education</h2>
          <div className="w-16 h-1 bg-brand-plum mx-auto rounded-full opacity-50"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-brand-plum/30 pl-8 md:pl-12 space-y-16">
            
            {profile.education.map((edu, index) => {
              // Emphasize the current B.Sc. degree
              const isCurrent = index === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Timeline node */}
                  <div className={`absolute -left-9.25 md:-left-13.25 rounded-full border-4 border-brand-ivory ${
                    isCurrent ? 'w-5 h-5 bg-brand-plum' : 'w-4 h-4 bg-brand-plum/50 top-1'
                  }`}></div>
                  
                  <div className={`flex flex-col md:flex-row md:items-baseline md:justify-between mb-2 ${
                    isCurrent ? '' : 'opacity-80'
                  }`}>
                    <h3 className={`font-serif text-brand-charcoal ${
                      isCurrent ? 'text-2xl md:text-3xl font-bold' : 'text-xl font-semibold'
                    }`}>
                      {edu.degree}
                    </h3>
                    <span className="text-sm font-semibold tracking-wider text-brand-plum/80 mt-1 md:mt-0 uppercase">
                      {edu.year}
                    </span>
                  </div>
                  
                  <div className="text-brand-charcoal/70">
                    <p className={`mb-1 ${isCurrent ? 'text-lg font-medium' : 'text-base'}`}>
                      {edu.institution}
                    </p>
                    {edu.gpa && (
                      <p className="text-sm font-mono bg-brand-gray/50 inline-block px-2 py-1 rounded mt-2">
                        {edu.gpa}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
            
          </div>
        </div>

      </div>
    </section>
  );
};
