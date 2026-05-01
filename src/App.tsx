/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Github, 
  Mail, 
  ChevronRight,
  Globe,
  Layers,
  Box,
  Zap
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Works', href: '#works' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-4 glass border-b border-white/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          ARTI<span className="text-white/40">FICER</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 glass rounded-full text-sm font-display font-semibold hover:bg-white hover:text-dark transition-all"
          >
            LET'S CHAT
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-12 flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-display font-bold uppercase tracking-tight"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ x: mousePos.x - 250, y: mousePos.y - 250 }}
          transition={{ type: 'spring', damping: 30, stiffness: 50 }}
          className="w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full absolute opacity-50"
        />
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-purple-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 mb-8 glass rounded-full text-[10px] md:text-xs font-mono tracking-[0.2em] text-white/80 uppercase"
        >
          Visual Alchemist & 3D Artist
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-7xl md:text-[14vw] lg:text-[12vw] font-display font-black leading-[0.82] tracking-tighter mb-12 text-gradient"
        >
          CRAFTING <br /> DIGITAL <br /> REALITIES
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-10"
        >
          <a href="#works" className="group flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
            Selected Works 
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
            </motion.div>
          </a>
          <div className="hidden md:block w-12 h-[1px] bg-white/20" />
          <div className="text-white/40 text-[10px] uppercase font-mono tracking-widest max-w-[200px] leading-relaxed">
            Pushing the boundaries of light & shadow in digital spaces.
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Neon Synthesis",
      category: "Environment Design",
      year: "2024",
      image: "https://picsum.photos/seed/neo3d/1200/900",
      className: "md:col-span-2 md:row-span-2"
    },
    {
      title: "Organic Flux",
      category: "Abstract Render",
      year: "2023",
      image: "https://picsum.photos/seed/organic3d/800/600",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Metal Soul",
      category: "Character Design",
      year: "2023",
      image: "https://picsum.photos/seed/character3d/800/600",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Void Architecture",
      category: "Spatial Concept",
      year: "2024",
      image: "https://picsum.photos/seed/arch3d/1200/800",
      className: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section id="works" className="py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-xs font-mono uppercase text-white/40 tracking-[0.3em] mb-4 block">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight">PORTFOLIO</h2>
          </div>
          <div className="text-white/60 max-w-sm text-right font-light">
            Each project is a deep dive into the intersection of light, geometry, and emotion.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl bg-card ${project.className}`}
            >
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/0 transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div>
                    <span className="text-xs font-mono text-white/60 mb-2 block tracking-widest uppercase">{project.category} — {project.year}</span>
                    <h3 className="text-2xl font-display font-bold">{project.title}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5" />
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

const Services = () => {
  const items = [
    {
      icon: <Box className="w-8 h-8" />,
      title: "3D Modeling",
      description: "High-fidelity assets for real-time engines and cinematic production."
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "LookDev",
      description: "Crafting unique textures and lighting setups that define atmosphere."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time FX",
      description: "Interactive particle systems and shaders for the next gen web."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Meta-Experiences",
      description: "Full immersive environment builds for virtual interactions."
    }
  ];

  return (
    <section id="services" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl glass hover:bg-white/10 transition-colors group cursor-default"
            >
              <div className="text-white/40 group-hover:text-white transition-colors mb-24">
                {item.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-4">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-xs font-mono uppercase text-white/40 tracking-[0.3em] mb-4 block">Let's collaborate</span>
            <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8">HAVE A <br /> PROJECT?</h2>
            <div className="flex flex-col gap-6">
              <a href="mailto:hello@artificer.studio" className="flex items-center gap-4 text-xl font-mono group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-white group-hover:text-dark transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                hello@artificer.studio
              </a>
              <div className="flex gap-4">
                {[Instagram, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white hover:text-dark transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:pt-24">
            <form className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Name</label>
                  <input type="text" className="bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Email</label>
                  <input type="email" className="bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors" placeholder="john@doe.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Message</label>
                <textarea rows={4} className="bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors resize-none" placeholder="Tell me about your vision..." />
              </div>
              <button className="w-full py-4 glass rounded-full font-display font-bold uppercase tracking-widest hover:bg-white hover:text-dark transition-all">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-white/40 text-xs font-mono uppercase tracking-widest">
          © 2024 ARTIFICER STUDIO. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-white/40 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">Privacy Policy</a>
          <a href="#" className="text-white/40 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">Terms</a>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-white/40 text-[10px] font-mono uppercase tracking-widest">Available for new work</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square bg-white/5 rounded-3xl overflow-hidden relative"
          >
            <img 
              src="https://picsum.photos/seed/artist_portrait/800/800" 
              alt="The Artist" 
              className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 p-6 glass rounded-2xl">
              <span className="text-2xl font-display font-bold">10+</span>
              <p className="text-[10px] font-mono uppercase text-white/60 tracking-widest">Years of Experience</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-mono uppercase text-white/40 tracking-[0.3em] mb-4 block">The Alchemist</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">I BELIEVE ART IS THE <br /> BRIDGE TO TOMORROW.</h2>
            <p className="text-white/60 mb-8 leading-relaxed text-lg">
              Based in London, I collaborate with global brands to create immersive digital experiences. My work focuses on the intersection of procedural generation, architectural visualization, and cinematic storytelling.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-display font-bold text-sm mb-2 uppercase tracking-widest">Global Clients</h4>
                <p className="text-xs text-white/40 font-mono">Apple, Nike, Mercedes, Spotify</p>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm mb-2 uppercase tracking-widest">Recognition</h4>
                <p className="text-xs text-white/40 font-mono">Adobe Design Awards, Awwwards Site of the Year</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="selection:bg-white selection:text-dark">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
