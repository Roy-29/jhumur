import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-12 md:py-16 bg-brand-ivory border-t border-brand-outline/50">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal mb-6">Let's build something meaningful.</h2>
          <p className="text-xl text-brand-charcoal/70 mb-12">
            Whether it's technology, creativity, collaboration or a new opportunity, I'd love to connect.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-10">
            <a 
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded text-base font-medium bg-brand-charcoal text-brand-ivory hover:bg-[#EA4335] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-3"
            >
              <Mail size={20} />
              Send an Email
            </a>

            <a 
              href={`https://wa.me/${profile.phone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded text-base font-medium bg-brand-charcoal text-brand-ivory hover:bg-[#25D366] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-3"
            >
              <MessageCircle size={20} />
              Message on WhatsApp
            </a>
            
            <a 
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded text-base font-medium bg-brand-charcoal text-brand-ivory hover:bg-[#0077b5] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              Connect on LinkedIn
            </a>

            <a 
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded text-base font-medium bg-brand-charcoal text-brand-ivory hover:bg-[#333] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              Connect on GitHub
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-brand-outline pt-8">
            
            <a 
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gray flex items-center justify-center mb-4 group-hover:bg-brand-plum group-hover:text-brand-ivory text-brand-charcoal transition-colors">
                <Mail size={20} />
              </div>
              <span className="text-sm font-semibold text-brand-charcoal/60 uppercase tracking-wider mb-1">E-MAIL</span>
              <span className="text-brand-charcoal group-hover:text-brand-plum transition-colors">{profile.email}</span>
            </a>
            
            <a href={`tel:${profile.phone}`} className="flex flex-col items-center group">
              <div className="w-12 h-12 rounded-full bg-brand-gray flex items-center justify-center mb-4 group-hover:bg-brand-plum group-hover:text-brand-ivory text-brand-charcoal transition-colors">
                <Phone size={20} />
              </div>
              <span className="text-sm font-semibold text-brand-charcoal/60 uppercase tracking-wider mb-1">Phone</span>
              <span className="text-brand-charcoal group-hover:text-brand-plum transition-colors">{profile.phone}</span>
            </a>
            
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gray flex items-center justify-center mb-4 group-hover:bg-brand-plum group-hover:text-brand-ivory text-brand-charcoal transition-colors">
                <MapPin size={20} />
              </div>
              <span className="text-sm font-semibold text-brand-charcoal/60 uppercase tracking-wider mb-1">Location</span>
              <span className="text-brand-charcoal group-hover:text-brand-plum transition-colors">{profile.location}</span>
            </a>
            
          </div>
          
        </motion.div>

      </div>
    </section>
  );
};
