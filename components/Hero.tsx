import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Simulate the "LIFTS TODAY" counter
    const interval = setInterval(() => {
      setCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black-void flex flex-col justify-center items-center">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://picsum.photos/seed/deadlift/1920/1080?grayscale&blur=2" 
            alt="Background" 
            className="h-full w-full object-cover opacity-30"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black-void via-transparent to-black-void" />
         <div className="absolute inset-0 bg-black-void/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
        <h1 className="font-bebas text-8xl md:text-[10rem] leading-none text-white tracking-tighter animate-pulse-fast drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">
          I DON'T COUNT REPS.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 group-hover:text-blood-red transition-colors duration-300">
            I MAKE REPS COUNT.
          </span>
        </h1>
        
        <p className="mt-8 font-inter font-bold text-xl md:text-2xl text-gray-300 tracking-widest uppercase">
          500lb Deadlift <span className="text-blood-red mx-2">|</span> 3,000 Days Straight <span className="text-blood-red mx-2">|</span> Zero Excuses
        </p>

        {/* Counter */}
        <div className="mt-12 font-mono text-neon-red text-lg md:text-xl tracking-widest border border-gunmetal bg-black/80 inline-block px-8 py-4 backdrop-blur-sm">
          LIFTS TODAY: <span className="text-white">{(14820 + count).toLocaleString()}</span>
          <div className="w-full bg-gunmetal h-1 mt-2 overflow-hidden">
            <div className="h-full bg-blood-red animate-[shimmer_2s_infinite] w-[80%]"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 z-10 animate-bounce">
        <ArrowDown className="text-blood-red h-10 w-10 drop-shadow-[0_0_10px_#ff0000]" />
      </div>
    </section>
  );
};

export default Hero;
