import { motion } from 'framer-motion';
import { Code2, Layout, Smartphone, Server, Database, Terminal } from 'lucide-react';
import { skills } from '../data/portfolioData';

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  mobile: Smartphone,
  backend: Server,
  databases: Database,
  "devops & tools": Terminal,
};

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-text-main flex items-center gap-4">
        <span className="text-accent-primary font-mono text-2xl">./</span> Technologies
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([category, skillList], idx) => {
          const Icon = categoryIcons[category] || Terminal;

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="relative bg-bg-card border border-border-subtle p-6 rounded-xl hover:border-accent-primary/50 transition-all duration-300 group overflow-hidden"
            >
              {/* Subtle corner glow on hover */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-accent-primary/15 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-border-subtle relative z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent-primary/10 text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-mono font-semibold text-text-main capitalize">
                    {category}
                  </h3>
                </div>
                <span className="text-xs font-mono text-text-muted">
                  {String(skillList.length).padStart(2, '0')}
                </span>
              </div>

              {/* Skills Pills */}
              <ul className="flex flex-wrap gap-2 relative z-10">
                {skillList.map((skill) => (
                  <li
                    key={skill}
                    className="text-xs font-mono text-text-muted bg-bg-base border border-border-subtle px-3 py-1.5 rounded-md hover:border-accent-primary/60 hover:text-accent-primary transition-colors duration-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;