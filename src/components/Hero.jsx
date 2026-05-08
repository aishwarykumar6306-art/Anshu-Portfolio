import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  // Parallax effects for text and shapes
  const textX = useSpring(useTransform(mouseX, [0, window.innerWidth], [-20, 20]), { stiffness: 100, damping: 30 });
  const textY = useSpring(useTransform(mouseY, [0, window.innerHeight], [-20, 20]), { stiffness: 100, damping: 30 });

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden bg-background"
    >
      {/* Animated Shapes */}
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 border border-primary/10 rounded-full blur-sm"
      />
      <motion.div 
        animate={{ 
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 left-1/4 w-64 h-64 border border-accent/10 rounded-full blur-sm"
      />

      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2 px-6 py-2 rounded-full glass border border-primary/20 text-primary text-sm font-bold uppercase tracking-[0.2em]"
        >
          <Sparkles size={16} className="animate-pulse" />
          The Future is Now
        </motion.div>

        <motion.div style={{ x: textX, y: textY }}>
          <motion.h1
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-[10rem] font-black leading-[0.8] tracking-tighter mb-12 select-none"
          >
            CREATING <br />
            <span className="text-gradient italic">DIGITAL</span> <br />
            MAGIC.
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-muted text-xl md:text-2xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed"
        >
          Anshu — A visionary Full-Stack Developer pushing the boundaries of web experiences through code and creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <button className="btn-premium group">
            Explore My Work
            <ChevronDown size={20} className="inline-block ml-2 group-hover:translate-y-1 transition-transform" />
          </button>
          <button className="px-8 py-4 rounded-2xl border border-foreground/10 font-bold hover:bg-foreground hover:text-background transition-all">
            Get In Touch
          </button>
        </motion.div>
      </div>

      {/* Cinematic Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-20" />
      
      {/* Animated Scroll Badge */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
      >
        <div className="w-8 h-12 rounded-full border-2 border-primary/20 flex justify-center p-2">
          <motion.div 
            animate={{ height: [8, 16, 8], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 bg-primary rounded-full" 
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
