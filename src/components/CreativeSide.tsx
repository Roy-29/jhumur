import { motion } from 'framer-motion';
import { PlayCircle, FolderHeart } from 'lucide-react';

export const CreativeSide = () => {
  return (
    <section className="py-12 md:py-16 bg-brand-surface">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        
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
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full md:w-1/2 flex flex-col gap-4"
          >
            <h3 className="font-serif text-2xl text-brand-charcoal mb-2">Featured Projects</h3>
            <p className="text-brand-charcoal/60 text-sm mb-4">
              Explore my video editing and content creation portfolio on Google Drive:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Editing Project 1", type: "folder", url: "https://drive.google.com/drive/folders/1x3zrXMaHGEb4QY74en1eYZzcwRqex2eQ" },
                { title: "Editing Project 2", type: "folder", url: "https://drive.google.com/drive/folders/1i5qlBD3-mlBiiuZNdQyREklGjCV13A2K" },
                { title: "Video Showcase 1", type: "file", url: "https://drive.google.com/file/d/16j8sAAevJoYdBbIM6uU9ZxI4HlWIMeu7/view?usp=drivesdk" },
                { title: "Video Showcase 2", type: "file", url: "https://drive.google.com/file/d/1YHoASH9Z30v_8VT-o78L-2YeAzzikdGL/view?usp=drivesdk" },
                { title: "Editing Project 3", type: "folder", url: "https://drive.google.com/drive/folders/16N7RtFOx-nrXgxbcXXw7jStn_In7iAsi" }
              ].map((project, i) => (
                <a 
                  key={i}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-brand-surface/50 backdrop-blur-md border border-brand-outline/50 hover:border-brand-plum/40 hover:bg-white/40 transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_25px_rgba(139,94,102,0.1)] group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-plum/10 flex items-center justify-center text-brand-plum group-hover:bg-brand-plum group-hover:text-brand-ivory transition-colors">
                    {project.type === 'folder' ? <FolderHeart size={18} /> : <PlayCircle size={18} />}
                  </div>
                  <span className="font-medium text-brand-charcoal text-sm group-hover:text-brand-plum transition-colors">{project.title}</span>
                </a>
              ))}
            </div>
          </motion.div>
          
        </div>

      </div>
    </section>
  );
};
