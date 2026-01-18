import React from 'react';
import { SOCIAL_POSTS } from '../constants';
import { Heart, MessageCircle, Play } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <section className="bg-black-void py-24 relative">
       <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Headline & Grid */}
          <div>
            <h2 className="font-bebas text-6xl md:text-8xl text-white mb-12">
              THE <span className="text-blood-red">FOLLOWING</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-4">
              {SOCIAL_POSTS.map((post) => (
                <div key={post.id} className="relative aspect-square group overflow-hidden border border-gunmetal bg-gunmetal cursor-pointer">
                  <img src={post.image} alt="Social post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                  
                  <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <div className="flex items-center space-x-4 mb-2">
                       <div className="flex items-center text-white"><Heart className="w-4 h-4 mr-1 text-blood-red fill-current" /> <span className="font-mono text-xs">{post.likes.toLocaleString()}</span></div>
                       <div className="flex items-center text-white"><MessageCircle className="w-4 h-4 mr-1" /> <span className="font-mono text-xs">{post.comments}</span></div>
                     </div>
                  </div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 p-2 opacity-100 group-hover:opacity-0 transition-opacity">
                     <Play className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Phone Mockup */}
          <div className="hidden lg:flex justify-center relative">
             <div className="relative w-[300px] h-[600px] bg-black border-8 border-steel rounded-[3rem] shadow-[0_0_50px_rgba(255,0,0,0.2)] overflow-hidden">
                <div className="absolute top-0 w-full h-full">
                  <img src="https://picsum.photos/seed/squatvideo/300/600" className="w-full h-full object-cover opacity-80" alt="Phone Screen" />
                  
                  {/* Mock UI */}
                  <div className="absolute bottom-10 left-4 right-4">
                     <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white/20"></div>
                        <div className="font-inter font-bold text-sm text-white shadow-black drop-shadow-md">@gymrat_official</div>
                     </div>
                     <p className="font-inter text-xs text-white/90">PR OR ER. 405LBS MOVES FAST TODAY. #gymrat #heavy #legs</p>
                  </div>
                </div>
                {/* Dynamic Island / Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>
             </div>
             
             {/* Background glow behind phone */}
             <div className="absolute inset-0 bg-blood-red blur-[100px] opacity-20 -z-10 rounded-full"></div>
          </div>

       </div>
    </section>
  );
};

export default SocialProof;
