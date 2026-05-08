import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, ShieldCheck } from 'lucide-react';

const achievements = [
  {
    title: "Hackathon Winner",
    org: "Global Dev Hack 2024",
    icon: <Trophy className="text-yellow-500" />,
    desc: "First place for building a decentralized AI-governed resource allocation system.",
  },
  {
    title: "AWS Certified",
    org: "Amazon Web Services",
    icon: <ShieldCheck className="text-blue-500" />,
    desc: "Solutions Architect Associate certification with expertise in scalable cloud architecture.",
  },
  {
    title: "Open Source Contributor",
    org: "React Ecosystem",
    icon: <Star className="text-purple-500" />,
    desc: "Significant contributions to major UI libraries used by thousands of developers.",
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-32 bg-background overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase"
            >
              Milestones
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black tracking-tighter"
            >
              LEVELING <br />
              <span className="text-gradient italic">UP.</span>
            </motion.h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="card-premium group hover:border-primary/30"
            >
              <div className="w-16 h-16 rounded-2xl bg-foreground/[0.03] flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                {React.cloneElement(item.icon, { size: 32 })}
              </div>
              <h4 className="text-2xl font-black mb-2">{item.title}</h4>
              <div className="text-primary font-bold text-sm uppercase tracking-widest mb-6">{item.org}</div>
              <p className="text-muted leading-relaxed text-lg">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
