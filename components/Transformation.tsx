import React, { useState, useRef, useEffect } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

const Transformation: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Touch support
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  return (
    <section className="h-screen w-full bg-black-void relative overflow-hidden flex flex-col justify-center items-center">
      <h2 className="absolute top-10 z-20 font-bebas text-6xl text-white drop-shadow-md">
        EVOLUTION <span className="text-blood-red">PROTOCOL</span>
      </h2>
      
      <div 
        ref={containerRef}
        className="relative w-full max-w-6xl aspect-[4/3] md:aspect-[21/9] border-y-2 border-gunmetal cursor-ew-resize overflow-hidden group"
        onTouchMove={handleTouchMove}
      >
        {/* AFTER Image (Background) */}
        <div className="absolute inset-0 bg-black">
          <img 
            src="https://picsum.photos/seed/muscles/1600/900" 
            alt="After" 
            className="w-full h-full object-cover opacity-90 contrast-125 saturate-50"
          />
          <div className="absolute top-1/2 right-10 -translate-y-1/2 text-right">
             <div className="font-bebas text-9xl text-white opacity-20 group-hover:opacity-80 transition-opacity text-glow">AFTER</div>
             <div className="font-mono text-neon-red text-xl">195 LBS <br/> 8% BF</div>
          </div>
        </div>

        {/* BEFORE Image (Foreground - Clipped) */}
        <div 
          className="absolute inset-0 bg-white border-r-4 border-blood-red"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src="https://picsum.photos/seed/skinny/1600/900?grayscale" 
            alt="Before" 
            className="w-full h-full object-cover filter brightness-75 grayscale"
            // We need to keep the image width fixed to prevent squishing
            style={{ width: containerRef.current?.offsetWidth || '100vw' }}
          />
          <div className="absolute top-1/2 left-10 -translate-y-1/2 text-left">
             <div className="font-bebas text-9xl text-black opacity-40">BEFORE</div>
             <div className="font-mono text-black font-bold text-xl bg-white/80 p-2 inline-block">185 LBS <br/> 25% BF</div>
          </div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-blood-red z-30 flex items-center justify-center shadow-[0_0_30px_#ff0000]"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="bg-blood-red p-2 rounded-full border-2 border-white hover:scale-125 transition-transform">
            <ChevronsLeftRight className="text-white h-6 w-6" />
          </div>
        </div>
      </div>
      
      <p className="mt-8 font-mono text-gray-500 text-sm">DRAG BARBELL TO REVEAL</p>
    </section>
  );
};

export default Transformation;
