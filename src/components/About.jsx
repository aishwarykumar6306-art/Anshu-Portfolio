import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Shield, Target } from 'lucide-react';
import profileImg from '../assets/certificates/portfolio image.png';

const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden bg-background">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Image/Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden aspect-square glass p-4 group/img">
              <img 
                src={profileImg} 
                alt="Profile" 
                className="w-full h-full object-cover object-top rounded-[2.5rem] transition-transform duration-700 group-hover/img:scale-110"
              />
            </div>
            
            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-8 -right-8 glass p-6 rounded-3xl shadow-2xl z-20 border-primary/20"
            >
              <div className="text-4xl font-black text-primary">3+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-muted">Years Exp.</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 glass p-6 rounded-3xl shadow-2xl z-20 border-accent/20"
            >
              <div className="text-4xl font-black text-accent">50+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-muted">Projects</div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-primary font-mono text-sm tracking-[0.3em] mb-8 uppercase flex items-center gap-2">
              <Zap size={16} /> Discovery
            </h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">
              MISSION <br />
              <span className="text-gradient">POSSIBLE.</span>
            </h3>
            
            <p className="text-muted text-xl mb-12 leading-relaxed">
              I am a visionary developer based in Delhi, India, specializing in crafting high-end digital experiences. My approach combines technical precision with creative intuition to solve complex problems through elegant code.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: <Target className="text-primary" />, title: "Precision", desc: "Pixel-perfect implementation with focus on detail." },
                { icon: <Shield className="text-accent" />, title: "Reliability", desc: "Scalable and secure architecture by default." }
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/[0.03] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-black">{item.title}</h4>
                  <p className="text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
