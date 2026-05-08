import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Rocket } from 'lucide-react';

const experiences = [
  {
    company: "CloudScale Systems",
    role: "Full Stack Intern",
    period: "2024 - Present",
    location: "Remote",
    desc: "Developing scalable microservices using Node.js and Docker. Building responsive frontend dashboards with React and Tailwind CSS. Optimized database queries, reducing response time by 30%.",
  },
  {
    company: "Spark Digital",
    role: "Web Development Intern",
    period: "2024",
    location: "New York, USA",
    desc: "Worked on cross-browser compatibility and responsive design. Integrated third-party APIs for real-time data visualization. Assisted in migrating legacy code to modern React components.",
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-32 bg-background overflow-hidden">
      <div className="section-container">
        <div className="mb-24 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase flex items-center justify-center md:justify-start gap-2"
          >
            <Rocket size={16} /> Professional Journey
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black tracking-tighter"
          >
            WORK <span className="text-gradient">HISTORY.</span>
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-foreground/5 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center gap-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 hidden md:block z-10" />

                <div className="w-full md:w-1/2">
                  <div className="card-premium group">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-2 text-muted text-sm font-medium">
                        <MapPin size={14} /> {exp.location}
                      </div>
                    </div>
                    <h4 className="text-3xl font-black mb-2 group-hover:text-primary transition-colors">{exp.role}</h4>
                    <h5 className="text-xl font-bold text-muted mb-6 flex items-center gap-2">
                      <Briefcase size={18} /> {exp.company}
                    </h5>
                    <p className="text-muted leading-relaxed text-lg">
                      {exp.desc}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
