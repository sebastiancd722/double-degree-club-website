import React from 'react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

const Hero = ({ id }: SectionProps) => (
  <section id={id} className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-neutral-950 scroll-mt-0">
    {/* Background Elements */}
    <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
    </div>

    <Container className="relative z-10">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal delay={0.1}>
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-10 border border-purple-500/20 bg-purple-900/10 backdrop-blur-sm">
              <span className="text-purple-500 text-[10px] font-bold tracking-[0.3em] uppercase">Wilfrid Laurier University</span>
            </div>
        </Reveal>
        
        <Reveal delay={0.2}>
            <div className="mb-6 relative">
              <span className="block text-[10px] sm:text-xs font-bold tracking-[0.5em] text-neutral-500 uppercase mb-4">The Official</span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-none">
                DOUBLE<br />DEGREE
              </h1>
              <span className="block text-5xl md:text-7xl lg:text-8xl font-thin tracking-tighter text-white/30 leading-none">
                CLUB
              </span>
            </div>
        </Reveal>
        
        <Reveal delay={0.3}>
            <p className="mb-12 text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed font-light">
            The premier student-led community for dual-degree candidates at Laurier. Bridging the gap between technical mastery and business acumen.
            </p>
        </Reveal>
        
        <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" href="#contact" className="min-w-[200px]">Get in Touch</Button>
            <Button size="lg" variant="outline" href="#events" className="min-w-[200px]">View Events</Button>
            </div>
        </Reveal>
      </div>
    </Container>
    
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
       <span className="text-[9px] uppercase tracking-[0.2em] text-white">Scroll</span>
       <div className="w-[1px] h-12 bg-white/20"></div>
    </div>
  </section>
);

const ValueProps = () => (
  <section className="py-24 bg-neutral-950 border-t border-white/5 relative">
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Reveal delay={0.1}>
          <div className="bg-neutral-900/20 p-8 border border-white/5 hover:border-purple-500/50 transition-all duration-300 h-full group">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <span className="font-bold text-lg">01</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-widest">Community</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
                Connect with a curated network of peers navigating the unique challenges of the CS+BBA and Math+BBA workloads.
            </p>
          </div>
        </Reveal>
        
        <Reveal delay={0.2}>
          <div className="bg-neutral-900/20 p-8 border border-white/5 hover:border-purple-500/50 transition-all duration-300 h-full group">
            <div className="w-10 h-10 bg-black border border-white text-white flex items-center justify-center mb-6 group-hover:border-purple-500 group-hover:text-purple-500 transition-colors">
                <span className="font-bold text-lg">02</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-widest">Excellence</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
                Access exclusive resources, mentorship programs, and study groups tailored for rigorous academic tracks.
            </p>
          </div>
        </Reveal>
        
        <Reveal delay={0.3}>
          <div className="bg-neutral-900/20 p-8 border border-white/5 hover:border-purple-500/50 transition-all duration-300 h-full group">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <span className="font-bold text-lg">03</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-widest">Growth</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
                Participate in recruiting events with top-tier firms that specifically value the multidisciplinary skillset.
            </p>
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);

export const Home = ({ id }: SectionProps) => {
  return (
    <>
      <Hero id={id} />
      <ValueProps />
    </>
  );
};