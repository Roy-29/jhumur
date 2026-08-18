import { profile } from '../data/profile';
import { Mail, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-footer text-brand-footer-text py-8 md:py-10">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <span className="font-serif text-2xl font-bold mb-2 tracking-tight">
            SJ.
          </span>
          <span className="text-brand-footer-text/60 text-sm">
            Computer Science Student • Tech • Creativity • Leadership
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-brand-footer-text/10 flex items-center justify-center hover:bg-[#EA4335] hover:text-white transition-colors"
            aria-label="Gmail"
          >
            <Mail size={18} />
          </a>
          <a 
            href={`https://wa.me/${profile.phone.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-brand-footer-text/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} />
          </a>
          <a 
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-brand-footer-text/10 flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a 
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-brand-footer-text/10 flex items-center justify-center hover:bg-[#333] hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
        </div>
        
      </div>
      
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 mt-8 pt-6 border-t border-brand-footer-text/10 text-center md:text-left text-xs text-brand-footer-text/40">
        <p>&copy; {new Date().getFullYear()} Sadia Islam Jhumur &middot; Built with care by Swapnil Roy</p>
      </div>
    </footer>
  );
};
