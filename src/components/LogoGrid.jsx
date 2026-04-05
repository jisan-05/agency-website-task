import React from 'react';

const LogoGrid = () => {
  // Using placeholder logos from Logoipsum to match your screenshot
  const logos = [
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon8.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon9.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon10.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon11.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon12.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon13.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon13.svg",
  ];

  return (
    <section className="bg-white border-t border-gray-100 max-w-300 mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {/* Map through the first 7 logos */}
        {logos.map((logo, index) => (
          <div 
            key={index} 
            className="flex items-center justify-center p-12 border-b border-r border-gray-100 group cursor-pointer"
          >
            <img 
              src={logo} 
              alt={`Client logo ${index + 1}`} 
              className="h-8 w-auto  transition-all duration-500 group-hover: group-hover:scale-110"
            />
          </div>
        ))}

        {/* The 8th box: Call to Action */}
        <div className="flex flex-col items-center justify-center p-12 border-b border-gray-100 text-center group cursor-pointer">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
            Next can be you.
          </p>
          <button className="text-xs font-bold uppercase tracking-tighter border-b border-transparent hover:border-black transition-all">
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default LogoGrid;