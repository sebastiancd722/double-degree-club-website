import React from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

export const About = ({ id }: SectionProps) => {
  return (
    <section id={id} className="py-32 bg-neutral-950 text-white scroll-mt-20 border-t border-white/5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <Reveal>
                <div className="inline-block mb-6 px-3 py-1 border border-purple-500/30 bg-purple-900/10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-purple-500">Who We Are</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter leading-tight">
                More Than Just a Degree. <br />
                <span className="text-neutral-500">A Discipline.</span>
                </h2>
            </Reveal>
            
            <Reveal delay={0.2}>
                <div className="prose prose-invert prose-lg text-neutral-400">
                    <p className="mb-6">
                    The Double Degree Club is a student-led community at <strong className="text-white">Wilfrid Laurier University (Laurier)</strong>. Founded in 2023, we exist to support students who refused to choose between their passions.
                    </p>
                    <p className="mb-8">
                    Navigating two rigorous academic programs simultaneously presents unique challenges. We provide the infrastructure for success through shared knowledge, mental health support, and professional advocacy within the Laurier ecosystem.
                    </p>
                </div>
                
                <div className="flex gap-4 mt-8">
                    <div className="h-0.5 w-16 bg-purple-500"></div>
                    <div className="h-0.5 w-4 bg-neutral-700"></div>
                </div>
            </Reveal>
          </div>

          <Reveal delay={0.4}>
            <div className="bg-neutral-900/50 p-12 border border-white/10 backdrop-blur-sm relative group hover:border-purple-500/30 transition-colors duration-500">
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/30 group-hover:border-purple-500 transition-colors"></div>
                
                <h3 className="text-sm font-bold text-white mb-8 uppercase tracking-[0.2em] flex items-center">
                <span className="w-2 h-2 bg-purple-500 mr-4"></span>
                Our Cohorts
                </h3>
                <ul className="space-y-6">
                {[
                    'Computer Science + Business Administration',
                    'Financial Math + Business Administration'
                ].map((item, i) => (
                    <li key={i} className="flex items-center text-neutral-300 pb-6 border-b border-white/5 last:border-0 last:pb-0 text-sm md:text-base tracking-wide uppercase font-medium hover:text-purple-500 transition-colors cursor-default">
                    {item}
                    </li>
                ))}
                </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};