import React, { useState, useEffect } from 'react';

/**
 * Custom Hook: useCountUp
 * Smoothly animates a number from 0 to the target end value
 */
const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return count;
};

const FlokaAboutSection = () => {
  const yearsExperience = useCountUp(25, 2000);
  const happyUsers = useCountUp(1200, 2500);

  return (
    <section className="bg-[#f9f9f9]  py-20 px-6 md:px-20 font-sans text-[#1a1a1a]">
      
      {/* --- HEADER SECTION --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 items-start">
        
        {/* Logo & Small Tagline (3 Columns) */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <div className="relative w-32 h-32 md:w-36 md:h-36">
            {/* Rotating Circular Text */}
            <div className="absolute inset-0 animate-spin-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <path 
                  id="circlePath" 
                  d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" 
                  fill="none" 
                />
                <text className="text-[7.5px] uppercase tracking-[0.2em] fill-gray-400 font-medium">
                  <textPath xlinkHref="#circlePath">
                    Design • Functionality • Clarity • Speed • 
                  </textPath>
                </text>
              </svg>
            </div>
            {/* Centered Static F */}
            <div className="absolute inset-0 flex items-center justify-center font-bold text-4xl">
              F
            </div>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
            We design every project with long-term success in mind.
          </p>
        </div>

        {/* Main Large Headline (9 Columns for extra width) */}
        <div className="md:col-span-9">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.05] tracking-tight text-balance">
            Our approach is straightforward— prioritizing functionality, speed, and clarity for solutions.
          </h2>
        </div>
      </div>

      {/* --- BENTO GRID SECTION --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 ">
        
        {/* Box 1: Experience Stats */}
        <div className="md:col-span-3 bg-white p-10 rounded-[2.5rem] flex flex-col justify-between shadow-sm border border-gray-100 h-125">
          <div>
            <h3 className="text-8xl font-light tracking-tighter">
              {yearsExperience}<span className="text-gray-200 ml-1">+</span>
            </h3>
            <p className="text-gray-400 text-xs mt-3 uppercase tracking-[0.2em] font-bold">Years of experience</p>
            <div className="h-[1px] bg-gray-100 my-10"></div>
            <p className="text-gray-600 leading-relaxed text-lg font-normal">
              Explore how we transform ideas into extraordinary digital experiences.
            </p>
          </div>
          <div className="mt-12">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-100 overflow-hidden">
                   <img src={`https://i.pravatar.cc/150?u=acc${i}`} alt="user" className="grayscale" />
                </div>
              ))}
            </div>
            <p className="text-sm font-bold mt-4 text-gray-900 tracking-tight">
              {happyUsers.toLocaleString()}+ happy users review
            </p>
          </div>
        </div>

        {/* Box 2: Hero Portrait / Quote */}
        <div className="md:col-span-6 relative group overflow-hidden rounded-[2.5rem] h-125 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.7] transition-transform duration-1000 group-hover:scale-105"
            alt="CEO Portrait"
          />
          {/* Top Right Badges */}
          <div className="absolute top-10 right-10 flex flex-col items-end gap-2 opacity-70">
            <span className="text-[9px] border border-white/30 px-3 py-1 rounded-full text-white uppercase tracking-widest font-bold">Ultra Prestigious</span>
            <span className="text-[9px] border border-white/30 px-3 py-1 rounded-full text-white uppercase tracking-widest font-bold">Hyper Best</span>
          </div>
          {/* Bottom Quote */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-12 flex flex-col justify-end">
            <p className="text-white text-2xl md:text-3xl leading-snug max-w-md font-light italic opacity-90">
              “At Floka, we merge strategy, creativity, and technology to shape brands that people love.”
            </p>
            <p className="text-white/40 text-xs mt-8 uppercase tracking-[0.3em] font-bold">Merizo H. Yelas / CEO</p>
          </div>
        </div>

        {/* Box 3 & 4 Stacked: Socials & Progress */}
        <div className="md:col-span-3 flex flex-col gap-2 ">
          {/* Socials Link Box */}
          <div className="bg-white p-5 rounded-[2.5rem] flex-1 shadow-sm border  border-gray-100 ">
            <p className="text-[10px] text-gray-400 mb-5 uppercase tracking-[0.2em] font-bold">Follow us</p>
            <h4 className="text-xl font-medium mb-8 tracking-tight">For check updates</h4>
            <div className="flex flex-wrap gap-2">
              {['DRIBBBLE', 'BEHANCE', 'LINKEDIN', 'X', 'XING'].map(link => (
                <button key={link} className="text-[10px] font-bold border border-gray-100 px-4 py-2.5 rounded-full hover:bg-black hover:text-white transition-all duration-300">
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Impressions / Progress Box */}
          <div className="bg-white p-5 rounded-[2.5rem] flex-1 shadow-sm border border-gray-100">
            <p className="text-[10px] text-gray-400 mb-8 uppercase tracking-[0.2em] font-bold">Impressions</p>
            <div className="space-y-7">
              <ProgressBar label="Solutions" value="100%" width="100%" />
              <ProgressBar label="UI/UX" value="90%" width="90%" active />
              <ProgressBar label="Explore" value="72%" width="72%" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Progress Bar Sub-Component
 */
const ProgressBar = ({ label, value, width, active = false }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-extrabold uppercase tracking-widest">
      <span className="text-gray-900">{label}</span>
      <span className="text-gray-400">{value}</span>
    </div>
    <div className="w-full bg-gray-50 h-8 rounded-xl overflow-hidden p-1.5 border border-gray-100/50">
      <div 
        className={`h-full rounded-lg transition-all duration-[1500ms] ease-out ${active ? 'bg-black shadow-lg shadow-black/20' : 'bg-gray-200'}`} 
        style={{ width }}
      ></div>
    </div>
  </div>
);

export default FlokaAboutSection;