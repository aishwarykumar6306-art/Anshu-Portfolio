import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin } from 'lucide-react';

const education = [
  {
    school: "University of Technology",
    degree: "B.Tech in Computer Science",
    period: "2022 - 2026",
    location: "New Delhi, India",
    desc: "Focusing on Software Engineering, Data Structures, and AI. Maintaining a 9.2 CGPA.",
  },
  {
    school: "Modern Public School",
    degree: "Higher Secondary Education",
    period: "2020 - 2022",
    location: "Delhi, India",
    desc: "Completed with a focus on Mathematics and Physics. 95% in Final Boards.",
  }
];

const Education = () => {
  return (
    <section id="education" className="relative py-32 bg-background/50 overflow-hidden">
      <div className="section-container">
        <div className="mb-24 text-center md:text-right">
          <motion.h2 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase flex items-center justify-center md:justify-end gap-2"
          >
            Academic Foundation <GraduationCap size={16} />
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black tracking-tighter"
          >
            LEARNING <span className="text-gradient">CURVE.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="card-premium group"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Award size={28} />
                </div>
                <div className="text-right">
                  <div className="text-primary font-bold text-sm uppercase tracking-widest">{edu.period}</div>
                  <div className="text-muted text-xs flex items-center justify-end gap-1"><MapPin size={12} /> {edu.location}</div>
                </div>
              </div>
              <h4 className="text-3xl font-black mb-3">{edu.degree}</h4>
              <h5 className="text-xl font-bold text-primary/80 mb-6">{edu.school}</h5>
              <p className="text-muted leading-relaxed text-lg">
                {edu.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
