import React from 'react';

const CosmicBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Deep Space Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#050510] to-black opacity-90"></div>
      
      {/* Stars - Simulated with CSS shadows/positioning via a repeated div pattern would be ideal, 
          but for simplicity in React we use a few absolute divs */}
      <div className="absolute top-0 left-0 w-full h-[200%] animate-stars opacity-50">
         <div className="absolute top-[10%] left-[20%] w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
         <div className="absolute top-[30%] left-[80%] w-2 h-2 bg-blue-200 rounded-full shadow-[0_0_15px_cyan]"></div>
         <div className="absolute top-[60%] left-[40%] w-1 h-1 bg-white rounded-full"></div>
         <div className="absolute top-[80%] left-[10%] w-1.5 h-1.5 bg-purple-300 rounded-full shadow-[0_0_10px_purple]"></div>
         {/* More random stars */}
         {[...Array(20)].map((_, i) => (
           <div 
             key={i}
             className="absolute bg-white rounded-full opacity-70"
             style={{
               top: `${Math.random() * 100}%`,
               left: `${Math.random() * 100}%`,
               width: Math.random() > 0.9 ? '3px' : '1px',
               height: Math.random() > 0.9 ? '3px' : '1px',
             }}
           />
         ))}
      </div>
    </div>
  );
};

export default CosmicBackground;