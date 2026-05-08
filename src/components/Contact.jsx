import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Phone, ArrowRight, Sparkles } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-background">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="glow-orb top-1/4 left-1/4 opacity-10" />
        <div className="glow-orb bottom-1/4 right-1/4 !bg-accent opacity-5" />
      </div>

      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-primary font-mono text-sm tracking-[0.3em] mb-8 uppercase flex items-center gap-2">
              <Sparkles size={16} /> Get In Touch
            </h2>
            <h3 className="text-6xl md:text-8xl font-black tracking-tighter mb-12">
              LET'S <br />
              <span className="text-gradient">COLLABORATE.</span>
            </h3>
            
            <p className="text-muted text-xl mb-16 max-w-md leading-relaxed">
              Have a visionary project in mind? Let's turn your ideas into digital reality with cutting-edge technology.
            </p>

            <div className="space-y-10">
              {[
                { icon: <Mail />, title: "Email Me", detail: "hello@anshu.dev", link: "mailto:hello@anshu.dev" },
                { icon: <MapPin />, title: "Location", detail: "New Delhi, India", link: "#" },
                { icon: <Phone />, title: "Call Me", detail: "+91 98765 43210", link: "tel:+919876543210" }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-muted uppercase tracking-widest mb-1">{item.title}</div>
                    <div className="text-xl font-bold group-hover:text-primary transition-colors">{item.detail}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <form className="card-premium space-y-8 !p-12 relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1 text-muted">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 rounded-2xl glass border border-foreground/5 focus:border-primary outline-none transition-all font-medium" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1 text-muted">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-6 py-4 rounded-2xl glass border border-foreground/5 focus:border-primary outline-none transition-all font-medium" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest ml-1 text-muted">Project Inquiry</label>
                <input 
                  type="text" 
                  className="w-full px-6 py-4 rounded-2xl glass border border-foreground/5 focus:border-primary outline-none transition-all font-medium" 
                  placeholder="What are we building?" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest ml-1 text-muted">Message</label>
                <textarea 
                  rows="5" 
                  className="w-full px-6 py-4 rounded-2xl glass border border-foreground/5 focus:border-primary outline-none transition-all font-medium resize-none" 
                  placeholder="Tell me more about the project..." 
                />
              </div>
              <button className="btn-premium w-full flex items-center justify-center gap-3 group text-lg py-5">
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
