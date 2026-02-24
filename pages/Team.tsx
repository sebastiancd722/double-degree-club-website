import React from 'react';
import { Container } from '../components/Container';
import { TEAM } from '../constants';
import { LinkedinIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

export const Team = ({ id }: SectionProps) => {
  return (
    <section id={id} className="py-32 bg-neutral-950 border-t border-white/5 scroll-mt-20">
      <Container>
        <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-24">
            <span className="text-purple-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">Meet The Team</h2>
            <p className="text-neutral-400 text-lg font-light">The students dedicated to serving the double degree community.</p>
            </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.1}>
                <div className="group text-left p-6 bg-neutral-900/20 border border-white/5 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 h-full hover:shadow-xl hover:shadow-purple-900/10">
                {/* Squared Photo */}
                <div className="relative mb-6 w-full aspect-square rounded-lg overflow-hidden bg-neutral-900 border border-white/10 group-hover:border-purple-500/30 transition-colors duration-500">
                    <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out" 
                    />
                    
                    {/* Overlay Social Link */}
                    <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-premium">
                         <a href="#" className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white hover:bg-purple-500 shadow-lg">
                            <LinkedinIcon className="w-4 h-4" />
                         </a>
                    </div>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-1 tracking-wide group-hover:text-purple-100 transition-colors">{member.name}</h3>
                <p className="text-purple-500 font-bold text-[10px] mb-4 uppercase tracking-[0.2em]">{member.role}</p>
                <p className="text-neutral-400 text-xs leading-relaxed border-t border-white/5 pt-4 group-hover:border-purple-500/20 transition-colors">
                    {member.bio}
                </p>
                </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};