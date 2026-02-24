import React, { useState, useEffect } from 'react';
import { Container } from './Container';
import { Button } from './Button';
import { MenuIcon, XIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from './Icons';
import { NAV_ITEMS } from '../constants';
import { Logo } from './Logo';
import { Reveal } from './Reveal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Handle scroll effects: background blur and active section highlighting
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Active section spy logic
      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is approximately in view (top third of screen)
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section;
            break; 
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    closeMenu();

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Clear hash if going to top
      window.history.pushState(null, '', ' ');
      return;
    }

    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    
    if (element) {
      // Use standard scrollIntoView which respects scroll-padding-top in CSS (html { scroll-padding-top: 100px })
      element.scrollIntoView({ behavior: 'smooth' });
      
      // Update URL hash without causing a jump
      window.history.pushState(null, '', href);
    }
  };

  const linkClass = (sectionId: string) => `
    text-xs font-bold transition-all duration-300 uppercase tracking-[0.15em] relative cursor-pointer
    ${activeSection === sectionId ? 'text-purple-500' : 'text-neutral-500 hover:text-white'}
    after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] 
    after:bg-purple-500 after:scale-x-0 after:origin-right after:transition-transform after:duration-300
    ${activeSection === sectionId ? 'after:scale-x-100 after:origin-left' : 'hover:after:scale-x-100 hover:after:origin-left hover:after:bg-white'}
  `;

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-black/90 backdrop-blur-md border-white/10 py-0 shadow-2xl' 
          : 'bg-transparent border-transparent py-4'
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            className="flex items-center gap-4 group cursor-pointer z-50 relative" 
            onClick={(e) => handleNavClick(e, '#')}
          >
            <Logo className="transition-transform duration-500 group-hover:rotate-180" />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white leading-none group-hover:text-purple-500 transition-colors">DOUBLE DEGREE CLUB</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-semibold mt-1">Est. 2023</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.filter(item => item.label !== 'Contact').map((item) => {
              const sectionId = item.href.substring(1);
              return (
                <a 
                  key={item.href} 
                  href={item.href} 
                  className={linkClass(sectionId)}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              );
            })}
            <Button 
                size="sm" 
                variant="primary" 
                className="ml-4"
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
            >
                Contact
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-sm transition-colors z-50 relative"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {/* Mobile Nav Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-40 transition-all duration-500 ease-in-out ${
            isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '0px' }}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 pt-20">
          {NAV_ITEMS.filter(item => item.label !== 'Contact').map((item) => (
            <a 
              key={item.href} 
              href={item.href}
              className="text-2xl font-bold text-white uppercase tracking-widest hover:text-purple-500 transition-colors"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-8">
              <Button size="lg" href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact Us</Button>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10 pt-20 pb-12 relative z-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <Logo className="w-6 h-6 text-xs" />
                <span className="text-sm font-bold text-white tracking-widest uppercase">Double Degree Club</span>
              </div>
              <p className="max-w-xs text-neutral-500 text-sm leading-relaxed mt-4">
                The premier community for ambitious students mastering multiple disciplines. Bridging the gap between technology, business, and innovation.
              </p>
            </Reveal>
          </div>
          
          <div>
            <Reveal delay={0.1}>
              <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.2em] mb-8">Navigation</h3>
              <ul className="space-y-4 text-sm">
                <li><a href="#about" className="text-neutral-500 hover:text-purple-500 transition-colors">About</a></li>
                <li><a href="#events" className="text-neutral-500 hover:text-purple-500 transition-colors">Events</a></li>
                <li><a href="#team" className="text-neutral-500 hover:text-purple-500 transition-colors">Team</a></li>
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.2}>
              <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.2em] mb-8">Connect</h3>
              <div className="flex gap-6">
                <a href="#" className="text-neutral-500 hover:text-purple-500 transition-colors"><InstagramIcon /></a>
                <a href="#" className="text-neutral-500 hover:text-purple-500 transition-colors"><TwitterIcon /></a>
                <a href="#" className="text-neutral-500 hover:text-purple-500 transition-colors"><LinkedinIcon /></a>
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.3}>
          <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[10px] text-neutral-600 uppercase tracking-widest">
              © {new Date().getFullYear()} Double Degree Club.
            </div>
            <div className="flex gap-6 text-[10px] text-neutral-600 uppercase tracking-widest">
              <a href="#" className="hover:text-neutral-400">Privacy</a>
              <a href="#" className="hover:text-neutral-400">Terms</a>
            </div>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
};

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-white selection:bg-purple-500 selection:text-white">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};