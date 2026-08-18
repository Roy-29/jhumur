import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { profile } from '../data/profile';
import { Code, Palette, MessageSquare, Award, Lightbulb } from 'lucide-react';

export const SkillGroups = () => {
  const categories = [
    { 
      id: 'programming', 
      label: 'Core Engineering', 
      icon: <Code className="text-brand-plum mb-6 group-hover:scale-110 transition-transform duration-500" size={32} strokeWidth={1.5} />,
      items: profile.skills.programming,
      colSpan: "md:col-span-2 lg:col-span-2"
    },
    { 
      id: 'technology', 
      label: 'Emerging Tech', 
      icon: <Lightbulb className="text-brand-plum mb-6 group-hover:scale-110 transition-transform duration-500" size={32} strokeWidth={1.5} />,
      items: profile.skills.technology,
      colSpan: "md:col-span-1 lg:col-span-1"
    },
    { 
      id: 'creative', 
      label: 'Creative & Media', 
      icon: <Palette className="text-brand-plum mb-6 group-hover:scale-110 transition-transform duration-500" size={32} strokeWidth={1.5} />,
      items: profile.skills.creative,
      colSpan: "md:col-span-1 lg:col-span-1"
    },
    { 
      id: 'professional', 
      label: 'Communication', 
      icon: <MessageSquare className="text-brand-plum mb-6 group-hover:scale-110 transition-transform duration-500" size={32} strokeWidth={1.5} />,
      items: profile.skills.professional,
      colSpan: "md:col-span-1 lg:col-span-1"
    },
    { 
      id: 'leadership', 
      label: 'Leadership', 
      icon: <Award className="text-brand-plum mb-6 group-hover:scale-110 transition-transform duration-500" size={32} strokeWidth={1.5} />,
      items: ['Campus Ambassador', 'Community Engagement', 'Event Organizing'],
      colSpan: "md:col-span-2 lg:col-span-1"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="skills" className="py-24 md:py-32 bg-brand-ivory relative overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-plum/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30vw] h-[30vw] rounded-full bg-brand-charcoal/5 blur-[100px]"></div>
      </div>

      <div className="container-max mx-auto px-6 md:px-16 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-brand-plum text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">Competencies</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal mb-6">
            The <span className="italic font-light text-brand-plum">Jhumur</span> Skill Map
          </h2>
          <div className="w-16 h-1 bg-brand-plum mx-auto rounded-full opacity-50 mb-6"></div>
          <p className="text-brand-charcoal/70 max-w-2xl mx-auto text-lg">
            A comprehensive breakdown of my technical, creative, and professional capabilities.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className={`bg-brand-surface/60 backdrop-blur-xl border border-brand-outline/50 p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_0_40px_rgba(139,94,102,0.12)] hover:border-brand-plum/30 transition-all duration-500 group relative overflow-hidden flex flex-col h-full ${category.colSpan}`}
            >
              {/* Card accent gradient */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-plum/10 rounded-full blur-2xl group-hover:bg-brand-plum/20 group-hover:scale-150 transition-all duration-700 pointer-events-none"></div>
              
              <div className="relative z-10 grow">
                {category.icon}
                <h3 className="font-serif text-2xl font-bold text-brand-charcoal mb-6 group-hover:text-brand-plum transition-colors duration-300">
                  {category.label}
                </h3>
                
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {category.items.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-brand-ivory/80 border border-brand-outline/50 rounded-full text-sm font-medium text-brand-charcoal/80 group-hover:border-brand-plum/20 hover:bg-brand-plum! hover:text-brand-ivory! transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};
