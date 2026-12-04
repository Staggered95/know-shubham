import { personalInfo, socialLinks } from '../data/portfolioData';
import { Github, Linkedin, Mail, Phone, FileText } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="w-full border-t border-border-subtle py-12 md:py-16 mt-24 bg-bg-base">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Top Section: Split on large screens, stacked on small */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 mb-12">
          
          {/* Left Column: Text */}
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-text-main mb-4 flex items-center gap-3">
              <span className="text-accent-primary font-mono text-xl">./</span> Get In Touch
            </h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              Currently looking for new opportunities. Whether you have a question, a project proposition, or just want to talk about Linux, tech, or anime, my inbox is always open.
            </p>
          </div>

          {/* Right Column: Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
            <a 
              href={`mailto:${personalInfo.email}`}
              className="flex items-center justify-center gap-2 bg-accent-primary text-white px-6 py-3 rounded-md font-mono text-sm hover:bg-accent-hover transition-colors shadow-lg shadow-accent-primary/20 w-full sm:w-auto"
            >
              <Mail size={18} /> Email Me
            </a>
            
            {personalInfo.phone && (
              <a 
                href={`tel:${personalInfo.phone}`}
                className="flex items-center justify-center gap-2 border border-border-subtle text-text-main px-6 py-3 rounded-md font-mono text-sm hover:border-accent-primary hover:text-accent-primary transition-colors w-full sm:w-auto"
              >
                <Phone size={18} /> Call Me
              </a>
            )}
          </div>
        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-border-subtle/50">
          
          {/* Social Links */}
          <div className="flex gap-6 items-center">
  <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110">
    <Github size={22} />
  </a>
  <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110">
    <Linkedin size={22} />
  </a>
  <a href={socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  </a>
  <a href={socialLinks.cv} download aria-label="Download CV" className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110">
    <FileText size={22} />
  </a>
</div>

          {/* Copyright text */}
          <div className="text-xs md:text-sm text-text-muted font-mono flex flex-col md:flex-row items-center md:gap-4 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
            <span className="hidden md:inline text-border-subtle">|</span>
            <p className="opacity-60 mt-2 md:mt-0">Built with React, Tailwind v4 & Framer Motion.</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;