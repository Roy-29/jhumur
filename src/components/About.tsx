
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { Code, Video, Users } from 'lucide-react';

export const About = () => {
  const cards = [
    {
      id: 'tech',
      title: 'Tech Explorer',
      description: 'Programming, Python, C, C++, Java and Machine Learning.',
      icon: <Code size={24} className="text-brand-plum" />,
    },
    {
      id: 'creative',
      title: 'Creative Mind',
      description: 'Video editing, social media and digital communication.',
      icon: <Video size={24} className="text-brand-plum" />,
    },
    {
      id: 'leadership',
      title: 'Community Leader',
      description: 'Campus ambassador roles, communication and collaboration.',
      icon: <Users size={24} className="text-brand-plum" />,
    },
  ];

  return (
    <section id="about" className="py-12 md:py-16 bg-brand-surface">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        
        {/* Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 mb-24">
          <div className="md:col-span-4 lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="sticky top-32"
            >
              <div className="w-full relative">
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal mb-6 relative z-10">
                  About <span className="italic font-light text-brand-plum">Me</span>
                </h2>
                <div className="w-16 h-1 bg-brand-plum rounded-full opacity-50 mb-8"></div>
                
                <p className="text-2xl font-serif text-brand-charcoal/90 mb-8 italic">
                  "I am Sadia Islam Jhumur, a final-year B.Sc. student in Computer Science & Engineering."
                </p>
              </div>
            </motion.div>
          </div>
          
          <div className="md:col-span-8 lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="prose prose-lg prose-headings:font-serif prose-p:font-sans prose-p:text-brand-charcoal/80 max-w-3xl"
            >
              <p className="text-xl md:text-2xl leading-relaxed font-light text-brand-charcoal mb-8">
                {profile.about.split('. ')[0]}.
              </p>
              <p className="text-lg leading-relaxed mb-12">
                {profile.about.split('. ').slice(1, -1).join('. ')}.
              </p>
              
              <blockquote className="border-l-2 border-brand-plum pl-8 py-2 my-12">
                <p className="text-xl md:text-2xl font-serif italic text-brand-charcoal m-0">
                  "Learning technology is not only about writing code — it's about creating solutions that matter."
                </p>
              </blockquote>
            </motion.div>
          </div>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15 }}
              className="bg-brand-gray/50 border border-brand-outline p-8 rounded-lg hover:shadow-[0_4px_20px_rgba(26,26,26,0.04)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6">{card.icon}</div>
              <h4 className="font-serif text-xl font-semibold text-brand-charcoal mb-3">{card.title}</h4>
              <p className="text-brand-charcoal/70 text-sm leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
