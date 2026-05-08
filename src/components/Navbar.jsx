import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code, Briefcase, Sun, Moon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className={`max-w-7xl mx-auto px-6`}>
        <nav className={`glass rounded-3xl px-8 py-4 flex items-center justify-between border-foreground/5 shadow-2xl transition-all duration-500 ${
          scrolled ? 'translate-y-0 opacity-100' : 'translate-y-2'
        }`}>
          <a href="#" className="text-2xl font-black tracking-tighter flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700">A</div>
            <span className="hidden sm:block font-extrabold tracking-tight">ANSHU</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold uppercase tracking-widest text-muted hover:text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-foreground/[0.03] flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden md:flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-foreground/[0.03] flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Code size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-xl bg-foreground/[0.03] flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Briefcase size={20} /></a>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full glass mt-4 mx-6 max-w-[calc(100%-3rem)] rounded-3xl overflow-hidden md:hidden border-foreground/5 shadow-2xl"
          >
            <div className="p-8 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenu(false)}
                  className="text-xl font-bold uppercase tracking-widest text-muted hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
