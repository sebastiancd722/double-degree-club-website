import React from 'react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Reveal } from '../components/Reveal';
import { CheckIcon } from '../components/Icons';

interface SectionProps {
  id?: string;
}

export const Join = ({ id }: SectionProps) => {
  const steps = [
    { title: "Application", desc: "Submit your academic details" },
    { title: "Verification", desc: "Proof of dual enrollment" },
    { title: "Onboarding", desc: "Access the community" }
  ];

  return (
    <section id={id} className="py-32 bg-neutral-950 border-t border-white/5 scroll-mt-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <Reveal>
                <span className="text-purple-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Membership</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">Join the Club</h2>
                <p className="text-lg text-neutral-400 mb-10 leading-relaxed font-light">
                Membership is exclusive to students currently enrolled in approved double degree programs at Wilfrid Laurier University. Verify your eligibility and gain access.
                </p>
            </Reveal>
            
            <div className="space-y-8 mb-12">
              {steps.map((step, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                    <div className="flex items-start group">
                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center border border-white/20 text-white font-mono text-xs mt-0.5 group-hover:border-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                        0{idx + 1}
                    </div>
                    <div className="ml-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-1 group-hover:text-purple-500 transition-colors">{step.title}</h4>
                        <p className="text-xs text-neutral-500 uppercase tracking-wider">{step.desc}</p>
                    </div>
                    </div>
                </Reveal>
              ))}
            </div>
            
            <Reveal delay={0.4}>
                <Button size="lg" href="#contact" variant="primary">Apply for Membership</Button>
            </Reveal>
          </div>

          <div className="relative">
             <Reveal delay={0.2}>
                {/* Abstract glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                
                {/* Premium Card Design */}
                <div className="relative bg-black p-10 aspect-[1.586/1] border border-white/10 flex flex-col justify-between group hover:border-purple-500/50 transition-all duration-500">
                
                {/* Card Header */}
                <div className="flex justify-between items-start">
                    <Logo className="w-12 h-12" />
                    <div className="text-right">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-purple-500 font-bold">Member Access</div>
                        <div className="text-white font-bold tracking-widest mt-1">2024-2025</div>
                    </div>
                </div>

                {/* Card Chip */}
                <div className="w-12 h-8 border border-white/20 bg-white/5 my-4 flex items-center justify-center">
                    <div className="w-8 h-5 border border-white/10"></div>
                </div>
                
                {/* Card Footer */}
                <div className="flex justify-between items-end">
                    <div>
                        <div className="text-[8px] uppercase tracking-[0.2em] text-neutral-500 mb-1">Holder</div>
                        <div className="font-mono text-white text-sm tracking-wider">STUDENT MEMBER</div>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-bold text-white">$10</span>
                        <span className="text-neutral-500 text-[10px] uppercase tracking-wider ml-2">/ Year</span>
                    </div>
                </div>
                </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};