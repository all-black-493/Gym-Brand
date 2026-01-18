import React from 'react';
import { TRAINING_DAYS } from '../constants';

const Philosophy: React.FC = () => {
  return (
    <section className="bg-gunmetal py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="font-bebas text-6xl md:text-8xl text-white">THE <span className="text-blood-red">METHOD</span></h2>
        <div className="h-1 w-24 bg-blood-red mt-2"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 px-4 overflow-x-auto pb-8 snap-x no-scrollbar md:justify-center">
        {TRAINING_DAYS.map((day, index) => (
          <div 
            key={day.id} 
            className="flex-shrink-0 w-full md:w-[400px] h-[600px] bg-black-void border border-steel relative group transition-all duration-500 hover:border-blood-red snap-center"
          >
             {/* Background Number */}
             <div className="absolute top-4 right-4 font-bebas text-[12rem] text-gunmetal leading-none select-none group-hover:text-blood-red/20 transition-colors">
               0{index + 1}
             </div>

             <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
               <h3 className="font-bebas text-5xl text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">
                 {day.title}
               </h3>
               <h4 className="font-inter font-bold text-blood-red text-xl mb-6 tracking-wider">
                 {day.subtitle}
               </h4>
               <p className="font-mono text-gray-400 leading-relaxed border-l-2 border-steel pl-4 group-hover:border-blood-red transition-colors">
                 {day.description}
               </p>
               
               <div className="mt-8 w-full h-1 bg-steel relative overflow-hidden">
                  <div className="absolute inset-0 bg-blood-red -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
               </div>
             </div>
             
             {/* Hover Glow Effect */}
             <div className="absolute inset-0 bg-gradient-to-t from-blood-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Philosophy;
