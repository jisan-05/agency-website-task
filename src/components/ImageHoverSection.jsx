import React from 'react';

const ImageHoverSection = () => {
  return (
    <section className="bg-white py-12 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Container */}
        <div className="relative overflow-hidden rounded-[2rem] group cursor-pointer">
          
          {/* The Image - Fixed multiline string error */}
          <img
            src="/actual.png" 
            alt="Team"
            className="w-full h-125 object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:blur-sm"
          />

          {/* Play Reel Button */}
          <div className="absolute bottom-8 left-8">
            <button className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4 ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-black">
                Play Reel
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageHoverSection;