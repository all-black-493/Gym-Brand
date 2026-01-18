import React from 'react';
import { Dumbbell, Heart, Trophy, Clock } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { STATS } from '../constants';

const data = [
  { name: 'Jan', val: 400 },
  { name: 'Feb', val: 415 },
  { name: 'Mar', val: 425 },
  { name: 'Apr', val: 440 },
  { name: 'May', val: 460 },
  { name: 'Jun', val: 500 },
];

const StatsWall: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-black-void py-20 px-4 flex flex-col justify-center items-center overflow-hidden">
      {/* Matrix Background Effect (Simple CSS) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 0, .3) 25%, rgba(255, 0, 0, .3) 26%, transparent 27%, transparent 74%, rgba(255, 0, 0, .3) 75%, rgba(255, 0, 0, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 0, 0, .3) 25%, rgba(255, 0, 0, .3) 26%, transparent 27%, transparent 74%, rgba(255, 0, 0, .3) 75%, rgba(255, 0, 0, .3) 76%, transparent 77%, transparent)',
             backgroundSize: '50px 50px'
           }} 
      />

      <div className="relative z-10 max-w-7xl w-full">
        <h2 className="font-bebas text-6xl md:text-8xl text-white mb-16 text-center tracking-tight">
          THE NUMBERS <span className="text-blood-red">DON'T LIE</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div 
              key={stat.id}
              className="group relative bg-gunmetal/50 border border-gunmetal p-8 h-64 flex flex-col justify-between overflow-hidden hover:border-blood-red transition-all duration-300 hover:-translate-y-2 box-glow"
            >
              {/* Scan Line */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blood-red/10 to-transparent h-[20%] w-full animate-scan opacity-0 group-hover:opacity-100 pointer-events-none" />

              <div className="flex justify-between items-start">
                <span className="font-mono text-gray-400 text-sm tracking-widest">{stat.label}</span>
                {stat.icon === 'dumbbell' && <Dumbbell className="text-blood-red h-6 w-6" />}
                {stat.icon === 'heart' && <Heart className="text-blood-red h-6 w-6" />}
                {stat.icon === 'trophy' && <Trophy className="text-blood-red h-6 w-6" />}
                {stat.icon === 'clock' && <Clock className="text-blood-red h-6 w-6" />}
              </div>

              <div className="font-bebas text-6xl text-white mt-4 group-hover:text-neon-red transition-colors">
                {stat.value}
                <span className="text-2xl ml-2 text-gray-500">{stat.suffix}</span>
              </div>

              {/* Mini Chart for the first item */}
              {stat.id === 1 && (
                <div className="h-16 w-full mt-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <Line type="monotone" dataKey="val" stroke="#ff0000" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
              
              {/* Decorative corner markers */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsWall;
