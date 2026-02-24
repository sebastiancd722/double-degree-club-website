import React from 'react';
import { Container } from '../components/Container';
import { SPONSORS } from '../constants';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

export const Sponsors = ({ id }: SectionProps) => {
  const getSponsorsByTier = (tier: string) => SPONSORS.filter(s => s.tier === tier);

  const TierSection = ({ tier, color }: { tier: string, color: string }) => {
    const sponsors = getSponsorsByTier(tier);
    if (sponsors.length === 0) return null;

    return (
      <div className="mb-20 last:mb-0">
        <Reveal>
            <div className="flex items-center justify-center gap-4 mb-10">
                <div className="h-px w-8 bg-white/10"></div>
                <h3 className={`text-[10px] font-bold uppercase tracking-[0.3em] text-center ${color}`}>
                {tier} Partners
                </h3>
                <div className="h-px w-8 bg-white/10"></div>
            </div>
        </Reveal>
        
        <div className="flex flex-wrap justify-center gap-6">
          {sponsors.map((sponsor, idx) => (
            <Reveal key={sponsor.id} delay={idx * 0.1} width="fit-content">
                <a 
                href={sponsor.websiteUrl}
                className="group flex flex-col items-center justify-center w-56 h-32 bg-neutral-900/30 border border-white/5 hover:border-purple-500/50 hover:bg-neutral-900 transition-all duration-300"
                >
                <span className="text-sm font-black text-neutral-500 group-hover:text-purple-500 transition-colors uppercase tracking-widest">{sponsor.name}</span>
                <span className="text-[8px] text-neutral-600 mt-2 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">{sponsor.description}</span>
                </a>
            </Reveal>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id={id} className="py-32 bg-neutral-950 border-t border-white/5 scroll-mt-20">
      <Container>
        <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-24">
            <span className="text-purple-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Corporate Network</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tighter">Industry Partners</h2>
            <p className="text-neutral-400 text-sm tracking-wide leading-relaxed">
                Connecting our members with world-class organizations that value multidisciplinary excellence.
            </p>
            </div>
        </Reveal>

        <TierSection tier="Gold" color="text-yellow-500" />
        <TierSection tier="Silver" color="text-neutral-400" />
        <TierSection tier="Bronze" color="text-amber-700" />

        <Reveal delay={0.4}>
            <div className="mt-24 text-center border-t border-white/5 pt-16">
            <p className="text-neutral-500 text-xs mb-6 uppercase tracking-widest">Interested in recruiting Laurier's top talent?</p>
            <Button variant="outline" href="#contact">Become a Sponsor</Button>
            </div>
        </Reveal>
      </Container>
    </section>
  );
};