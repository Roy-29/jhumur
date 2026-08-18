import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export const Leadership = () => {
  return (
    <section id="leadership" className="py-12 md:py-16 bg-brand-ivory">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">Beyond the Classroom</h2>
            <p className="text-brand-charcoal/70 text-lg">
              Learning, connecting and creating impact beyond academics.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-1 bg-brand-plum rounded-full opacity-50"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profile.leadership.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15 }}
              className="bg-brand-surface/50 backdrop-blur-md border border-brand-outline/50 p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_0_40px_rgba(139,94,102,0.15)] hover:border-brand-plum/40 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Decorative accent line */}
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-plum/20 group-hover:bg-brand-plum transition-colors duration-500"></div>
              
              <h3 className="font-serif text-2xl font-bold text-brand-charcoal mb-2">{role.organization}</h3>
              <div className="inline-block px-3 py-1 bg-brand-gray text-brand-charcoal text-xs font-bold tracking-wider uppercase rounded-full mb-6">
                {role.role}
              </div>
              
              <p className="text-brand-charcoal/70 leading-relaxed">
                {role.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
