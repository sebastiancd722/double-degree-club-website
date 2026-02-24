import React, { useState } from 'react';
import { Container } from '../components/Container';
import { EVENTS } from '../constants';
import { CalendarIcon, MapPinIcon, ArrowRightIcon } from '../components/Icons';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

export const Events = ({ id }: SectionProps) => {
  const [filter, setFilter] = useState<'upcoming' | 'past'>('upcoming');

  const filteredEvents = EVENTS.filter(event => 
    filter === 'upcoming' ? event.isUpcoming : !event.isUpcoming
  );

  return (
    <section id={id} className="py-32 bg-black text-white border-t border-white/5 scroll-mt-20">
      <Container>
        <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-white/10 pb-10">
            <div>
                <span className="text-purple-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Schedule</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">Events & Gatherings</h2>
            </div>
            
            <div className="flex gap-4">
                <button
                onClick={() => setFilter('upcoming')}
                className={`px-8 py-3 text-[10px] uppercase font-bold tracking-widest transition-all duration-300 ${
                    filter === 'upcoming' 
                    ? 'bg-purple-600 text-white shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)]' 
                    : 'text-neutral-500 hover:text-white border border-white/20 hover:bg-white/5'
                }`}
                >
                Upcoming
                </button>
                <button
                onClick={() => setFilter('past')}
                className={`px-8 py-3 text-[10px] uppercase font-bold tracking-widest transition-all duration-300 ${
                    filter === 'past' 
                    ? 'bg-purple-600 text-white shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)]' 
                    : 'text-neutral-500 hover:text-white border border-white/20 hover:bg-white/5'
                }`}
                >
                Past
                </button>
            </div>
            </div>
        </Reveal>

        <div className="grid gap-px bg-white/10 border border-white/10">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
             <Reveal key={event.id} delay={index * 0.1}>
                <div className="bg-neutral-950 p-10 flex flex-col md:flex-row gap-10 group hover:bg-neutral-900/80 transition-all duration-500 hover:shadow-[inset_0_0_100px_-50px_rgba(147,51,234,0.1)]">
                    <div className="md:w-32 flex-shrink-0 flex flex-col justify-center border-l border-white/20 pl-6 md:border-l-0 md:border-t md:pt-6 md:pl-0 transition-colors group-hover:border-purple-500/50">
                        <span className="text-purple-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-2 group-hover:text-purple-400 transition-colors">
                        {event.date.split('•')[0].split(',')[0]}
                        </span>
                        <span className="text-white font-bold text-3xl tracking-tighter group-hover:scale-105 transition-transform duration-500 origin-left">
                        {event.date.split(' ')[1].replace(',', '')}
                        </span>
                    </div>
                    
                    <div className="flex-grow pt-2">
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-500 transition-colors duration-300">{event.title}</h3>
                        <p className="text-neutral-500 mb-6 max-w-2xl text-sm leading-relaxed group-hover:text-neutral-400 transition-colors">{event.description}</p>
                        <div className="flex items-center gap-8 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                        <span className="flex items-center"><CalendarIcon className="w-3 h-3 mr-2 text-purple-500" /> {event.date.split('•')[1] || 'TBD'}</span>
                        <span className="flex items-center"><MapPinIcon className="w-3 h-3 mr-2 text-purple-500" /> {event.location}</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-end">
                        <Button variant="outline" className="w-full md:w-auto border-white/20 text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white transition-all duration-300">
                        RSVP <ArrowRightIcon className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>
              </Reveal>
            ))
          ) : (
            <Reveal>
              <div className="p-20 text-center bg-neutral-950">
                 <p className="text-neutral-600 uppercase tracking-widest text-xs">No events found for this period.</p>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
};