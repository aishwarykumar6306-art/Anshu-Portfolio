import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award, Calendar, ShieldCheck } from 'lucide-react';

// Import certificates from assets
import cert1 from '../assets/certificates/anshu certificate 1.jpg';
import cert2 from '../assets/certificates/anshu certificate 2.jpg';
import cert3 from '../assets/certificates/anshu certificate 3.jpg';
import cert4 from '../assets/certificates/anshu certificate 4.jpg';
import cert5 from '../assets/certificates/anshu certificate 5.jpg';
import cert6 from '../assets/certificates/anshu certificate 6.jpg';
import cert7 from '../assets/certificates/anshu certificate 7.jpg';
import cert8 from '../assets/certificates/anshu certificate 8.jpg';
import cert9 from '../assets/certificates/anshu certificate 9.jpg';
import cert10 from '../assets/certificates/anshu certificate 10.jpg';
import cert11 from '../assets/certificates/anshu certificate 11.jpg';
import cert12 from '../assets/certificates/anshu certificate 12.jpg';

const certificates = [
  {
    title: "Runway Fame Winner",
    issuer: "18th Sagar Fiesta 2025",
    org: "SISTec Gandhi Nagar",
    date: "April 2025",
    image: cert10,
    category: "Achievement"
  },
  {
    title: "Mobile App Development",
    issuer: "Flutter & Saksham",
    org: "Saksham Digital Tech",
    date: "Jan 2026",
    image: cert2,
    category: "App Dev"
  },
  {
    title: "C Essentials 2",
    issuer: "Cisco Academy",
    org: "SISTec-Sagar Group",
    date: "Dec 2025",
    image: cert1,
    category: "Programming"
  },
  {
    title: "Samadhan 2.0 Hackathon",
    issuer: "National Level Hackathon",
    org: "SISTec Gandhi Nagar",
    date: "Sept 2025",
    image: cert5,
    category: "Achievement"
  },
  {
    title: "Wireframe to Webframe",
    issuer: "OSPC - VIT Chennai",
    org: "Office of Student Welfare",
    date: "Nov 2024",
    image: cert11,
    category: "UI/UX Design"
  },
  {
    title: "C Essentials 1",
    issuer: "Cisco Academy",
    org: "SISTec-Sagar Group",
    date: "Dec 2025",
    image: cert4,
    category: "Programming"
  },
  {
    title: "DSA Workshop",
    issuer: "Coding Thinkers",
    org: "ISTE SC MANIT",
    date: "Sept 2024",
    image: cert12,
    category: "Algorithms"
  },
  {
    title: "Microsoft Learning",
    issuer: "7 Learning Pathways",
    org: "Microsoft Learn",
    date: "2024",
    image: cert3,
    category: "Cloud & AI"
  },
  {
    title: "Azure AI Studio",
    issuer: "Microsoft Learn",
    org: "Student Ambassador",
    date: "Dec 2024",
    image: cert8,
    category: "Cloud & AI"
  },
  {
    title: "Math Magica Workshop",
    issuer: "National Math Day",
    org: "SISTec Gandhi Nagar",
    date: "Dec 2024",
    image: cert6,
    category: "Mathematics"
  },
  {
    title: "Poster Presentation",
    issuer: "National Math Day",
    org: "SISTec Gandhi Nagar",
    date: "Dec 2024",
    image: cert7,
    category: "Achievement"
  },
  {
    title: "React Workshop",
    issuer: "Techno",
    org: "Web Development",
    date: "Nov 2024",
    image: cert9,
    category: "Frontend"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="relative py-32 bg-background/30 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-mono text-sm tracking-[0.3em] mb-6 uppercase"
            >
              Credentials
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black tracking-tighter uppercase"
            >
              PROVEN <br />
              <span className="text-gradient italic">EXPERTISE.</span>
            </motion.h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="card-premium h-full flex flex-col p-0 overflow-hidden border-foreground/5 hover:border-primary/20 transition-all duration-500">
                {/* Image Container */}
                <div className="relative aspect-[1.414/1] overflow-hidden bg-foreground/5">
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&q=80&w=1000';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-2xl"
                    >
                      <ExternalLink size={24} />
                    </motion.div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-lg glass text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/20">
                      {cert.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 text-primary/60 mb-4 font-mono text-[10px] uppercase tracking-widest">
                    <Calendar size={12} />
                    <span>{cert.date}</span>
                  </div>
                  
                  <h4 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors leading-tight">
                    {cert.title}
                  </h4>
                  
                  <div className="mt-auto pt-6 border-t border-foreground/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center text-primary">
                        <Award size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">{cert.issuer}</div>
                        <div className="text-xs text-muted font-medium">{cert.org}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
