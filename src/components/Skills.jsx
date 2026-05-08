import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Globe, Cpu, Rocket } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="text-primary" size={24} />,
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript", "Three.js"]
  },
  {
    title: "Backend & Cloud",
    icon: <Database className="text-accent" size={24} />,
    skills: ["Node.js", "PostgreSQL", "MongoDB", "AWS", "Docker", "Python"]
  },
  {
    title: "Tools & Design",
    icon: <Cpu className="text-primary-light" size={24} />,
    skills: ["Git", "Figma", "Postman", "Linux", "VS Code", "Vercel"]
  }
];

const allTools = [
  "React", "Node.js", "Next.js", "TypeScript", "Tailwind", "PostgreSQL", 
  "Docker", "AWS", "Figma", "Python", "GraphQL", "Three.js", "Redux"
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-32 overflow-hidden bg-background">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase flex items-center gap-2"
            >
              <Rocket size={16} /> Technical Stack
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black tracking-tight"
            >
              CRAFTING WITH <br />
              <span className="text-gradient">EXCELLENCE.</span>
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted text-lg max-w-xs mb-4"
          >
            Leveraging the latest industry-standard tools to build scalable and high-performance applications.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="card-premium group"
            >
              <div className="w-14 h-14 rounded-2xl bg-foreground/[0.03] flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                {category.icon}
              </div>
              <h4 className="text-2xl font-bold mb-6">{category.title}</h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="px-4 py-2 rounded-xl bg-foreground/[0.03] text-sm font-medium border border-foreground/5 hover:border-primary/30 hover:bg-primary/5 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tools Marquee */}
      <div className="relative py-12 border-y border-foreground/5 bg-foreground/[0.01]">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex items-center gap-12">
            {[...allTools, ...allTools].map((tool, i) => (
              <span 
                key={i} 
                className="text-6xl md:text-8xl font-black text-foreground/[0.05] hover:text-primary transition-colors cursor-default tracking-tighter"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
        {/* Gradients Overlay */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
  );
};

export default Skills;
