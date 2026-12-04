import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { Github, Linkedin, FileText } from 'lucide-react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "> Initializing session...";

  // Terminal typing effect
  useEffect(() => {
    let i = 0;
    const typingTimer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingTimer);
      }
    }, 60); // Milliseconds per character. Lower is faster.
    
    return () => clearInterval(typingTimer);
  }, []);

  return (
    <section id="hero" className="flex flex-col justify-center min-h-[75vh] items-start">
      
      {/* Animated Terminal Greeting */}
      <div className="text-accent-primary font-mono text-sm md:text-base mb-6 flex items-center h-6">
        <span>{typedText}</span>
        {/* Blinking block cursor */}
        <span className="w-2.5 h-4 bg-accent-primary ml-1.5 animate-pulse"></span>
      </div>

      {/* Main headings - Framer Motion staggers these in after the typing starts */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-text-main"
      >
        {personalInfo.name}.
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        className="text-3xl md:text-5xl text-text-muted font-mono mb-8"
      >
        {personalInfo.role}
      </motion.h2>

      {/* Short bio / Philosophy */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="max-w-2xl text-text-muted leading-relaxed mb-10 text-lg"
      >
        {personalInfo.tagline} <br />
        <span className="italic">"{personalInfo.philosophy}"</span>
      </motion.p>
      
      {/* Calls to Action */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="flex flex-wrap gap-6 items-center"
      >
        <a 
          href="#projects" 
          className="px-6 py-3 border border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-text-main transition-colors duration-300 font-mono text-sm rounded-sm"
        >
          View Projects
        </a>
        
        <div className="flex gap-4 items-center border-l border-border-subtle pl-6">
          <a 
            href={socialLinks.github} 
            target="_blank" 
            rel="noreferrer"
            className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110 duration-200"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a 
            href={socialLinks.linkedin} 
            target="_blank" 
            rel="noreferrer"
            className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110 duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a href={socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="text-text-muted hover:text-accent-primary transition-colors transform hover:scale-110">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
            </svg>
          </a>
          <a 
            href={socialLinks.cv} 
            download
            className="text-text-muted hover:text-accent-primary transition-colors flex items-center gap-2 font-mono text-sm group"
            aria-label="Download CV"
          >
            <FileText size={24} className="transform group-hover:scale-110 duration-200" />
            <span className="hidden sm:inline">CV.pdf</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;