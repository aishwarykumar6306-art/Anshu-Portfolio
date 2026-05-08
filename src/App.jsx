import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import { Code, Briefcase, Mail, MessageSquare } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio-theme');
      if (savedTheme) return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Sync theme with document attribute
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smoothHover: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="relative bg-background text-foreground selection:bg-primary/20">
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Dynamic Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="glow-orb top-[-10%] left-[-10%]" />
        <div className="glow-orb bottom-[-10%] right-[-10%] !bg-accent opacity-10" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Achievements />
        <Contact />
      </main>

      <footer className="relative z-10 bg-foreground/[0.02] border-t border-foreground/5 py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <a href="#" className="text-4xl font-black tracking-tighter inline-flex items-center gap-3 mb-12 group">
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center group-hover:rotate-12 transition-transform">A</div>
            <span className="text-gradient">ANSHU</span>
          </a>
          
          <div className="flex justify-center gap-8 mb-16">
            {[
              { icon: <Code size={24} />, link: "#", label: "GitHub" },
              { icon: <Briefcase size={24} />, link: "#", label: "LinkedIn" },
              { icon: <MessageSquare size={24} />, link: "#", label: "Twitter" },
              { icon: <Mail size={24} />, link: "#", label: "Email" }
            ].map((social, i) => (
              <motion.a 
                key={i} 
                href={social.link}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all shadow-lg"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          <div className="pt-16 border-t border-foreground/5 text-muted text-sm font-medium">
            <p>© 2026 Anshu. Crafted with Passion & Code.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
