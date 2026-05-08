import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Quantum Nexus",
    category: "Full Stack / AI",
    desc: "A decentralized AI-driven platform for real-time data orchestration and predictive analytics.",
    tech: ["React", "Go", "TensorFlow", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2832"
  },
  {
    title: "Etheria Dashboard",
    category: "FinTech / Web3",
    desc: "Next-generation financial dashboard with deep blockchain integration and live market tracking.",
    tech: ["Next.js", "Solidity", "Ethers.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Nebula Core",
    category: "SaaS / Cloud",
    desc: "Cloud-native infrastructure management suite with automated scaling and intelligent monitoring.",
    tech: ["React", "Node.js", "AWS", "Kubernetes"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
  },
  {
    title: "Vortex AI",
    category: "Generative AI",
    desc: "A high-performance orchestration engine for Large Language Models with built-in bias detection.",
    tech: ["Python", "PyTorch", "FastAPI", "Redis"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Solaris Spatial",
    category: "Design / Spatial",
    desc: "Interactive 3D design system optimized for spatial computing and augmented reality interfaces.",
    tech: ["Three.js", "React Three Fiber", "WebXR"],
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2070"
  },
  {
    title: "Zenith Ledger",
    category: "Cybersecurity / Web3",
    desc: "Real-time threat detection and security auditing tool for smart contracts on Ethereum and Solana.",
    tech: ["Rust", "Solidity", "GraphQL", "Azure"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&q=80&w=2034"
  },
  {
    title: "Titan OS",
    category: "IoT / Systems",
    desc: "Ultra-lightweight operating system for industrial IoT sensors featuring zero-trust security.",
    tech: ["C++", "FreeRTOS", "MQTT", "ESP32"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase"
          >
            Selected Works
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black tracking-tighter"
          >
            DIGITAL <br />
            <span className="text-gradient italic">ARTIFACTS.</span>
          </motion.h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="group relative"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] aspect-[16/10] bg-foreground/5 mb-8">
              <motion.img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-2xl bg-white text-primary flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"><Code2 size={20} /></a>
                  <a href="#" className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"><ExternalLink size={20} /></a>
                </div>
              </div>
            </div>

            <div className="px-2">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">{project.category}</span>
                  <h4 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" size={20} />
                  </h4>
                </div>
              </div>
              <p className="text-muted text-base mb-6 max-w-sm line-clamp-2">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="px-4 py-1.5 rounded-xl glass border border-foreground/5 text-[10px] font-bold uppercase tracking-widest">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 text-center"
      >
        <p className="text-muted font-medium mb-8">More artifacts are currently under classification...</p>
        <button className="px-8 py-4 rounded-2xl border border-foreground/10 font-bold hover:bg-foreground hover:text-background transition-all">
          View Archive
        </button>
      </motion.div>
    </section>
  );
};

export default Projects;
