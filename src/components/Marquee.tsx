import { motion } from 'framer-motion';

export const Marquee = () => {
  const text = "COMPUTER SCIENCE • CREATIVITY • LEADERSHIP • TECHNOLOGY • ";
  
  return (
    <div className="w-full bg-brand-charcoal text-brand-ivory py-4 overflow-hidden flex whitespace-nowrap relative z-20">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-brand-charcoal to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-brand-charcoal to-transparent z-10"></div>
      
      <motion.div 
        className="flex items-center text-sm font-bold tracking-[0.3em] uppercase opacity-80"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
      >
        <span>{text}{text}{text}{text}</span>
      </motion.div>
    </div>
  );
};
