import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export const PortfolioCard = ({ image, title, categories, year, isFullWidth = false }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    // Calculate position relative to the card center for a "magnetic" pull effect
    const x = (e.clientX - left - width / 2) * 0.15;
    const y = (e.clientY - top - height / 2) * 0.15;
    setMousePos({ x, y });
  };

  return (
    <div className={`group cursor-pointer ${isFullWidth ? 'md:col-span-2' : 'md:col-span-1'}`}>
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setMousePos({ x: 0, y: 0 });
        }}
        className="relative overflow-hidden rounded-[2rem] bg-gray-100 aspect-[4/3] md:aspect-auto md:h-[420px]"
      >
        {/* Image with subtle zoom on hover */}
        <img 
          src={image} 
          alt={title}
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Top-Right Arrow Button (Magnetic) */}
        <motion.div 
          animate={{ x: mousePos.x, y: mousePos.y }}
          transition={{ type: 'spring', damping: 20, stiffness: 150 }}
          className="absolute top-8 right-8 w-14 h-14 bg-white rounded-full flex items-center justify-center z-20 shadow-lg"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </motion.div>

        {/* Bottom Categories (Expanding Animation) */}
        <div className="absolute bottom-8 left-8 flex flex-col gap-2 overflow-hidden">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat, i) => (
              <span key={i} className="bg-black/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/20">
                {cat}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Info Footer */}
      <div className="flex justify-between items-center mt-6 px-2">
        <h3 className="text-sm font-bold uppercase tracking-wider">{title}</h3>
        <span className="text-gray-400 text-sm font-medium">{year}</span>
      </div>
      <div className="h-[1px] bg-gray-200 mt-4 w-full" />
    </div>
  );
};