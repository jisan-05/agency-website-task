import React from 'react';

const ScrollingText = () => {
  const text = "how our team combines creativity, ";

  return (
    <section className="bg-[#f9f9f9] py-16 overflow-hidden relative">
      {/* Edge Fades: These create the soft disappearing effect on the left and right */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f9f9f9] to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f9f9f9] to-transparent z-10"></div>

      {/* Infinite Scroll Container */}
      <div className="flex whitespace-nowrap">
        {/* We repeat the text block multiple times to ensure no gaps during the loop */}
        <div className="flex animate-marquee items-center">
          {[...Array(6)].map((_, i) => (
            <h2 
              key={i} 
              className="text-6xl md:text-8xl lg:text-[10rem] font-medium tracking-tighter text-[#1a1a1a] px-4"
            >
              {text}
            </h2>
          ))}
        </div>
        
        {/* Duplicate of the div above for the seamless loop transition */}
        <div className="flex animate-marquee items-center" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <h2 
              key={i} 
              className="text-5xl md:text-6xl lg:text-[8rem] font-medium tracking-tighter text-[#1a1a1a] px-4"
            >
              {text}
            </h2>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollingText;