import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    'ABOUT', 'SERVICES', 'INDUSTRIES', 'CASE STUDIES', 'CAREERS', 'BLOG', 'CONTACT'
  ];

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* --- Logo Section --- */}
      <div className="flex items-center gap-2 cursor-pointer">
        {/* Replace with your actual SVG or Logo Image */}
        <div className="text-3xl font-bold tracking-tighter flex items-center">
          <span className="text-4xl">B</span>IRD
        </div>
      </div>

      {/* --- Desktop Links --- */}
      <div className="hidden lg:flex items-center space-x-8">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            className="text-md font-bold tracking-widest hover:text-yellow-400 transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      {/* --- Right Side Actions --- */}
      <div className="flex items-center gap-6">
        {/* Call to Action Button */}
        <button className="hidden sm:block bg-[#FFD541] text-black px-6 py-3 rounded-md text-[11px] font-bold tracking-widest hover:bg-yellow-500 transition-all active:scale-95">
          GET A QUOTE
        </button>

        {/* Language Selector */}
        <div className="hidden md:flex items-center gap-2 cursor-pointer group">
          <img 
            src="https://flagcdn.com/w20/us.png" 
            alt="USA Flag" 
            className="w-5 h-auto"
          />
          <span className="text-[11px] font-bold tracking-widest group-hover:text-yellow-400 transition-colors">
            EN (USA)
          </span>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* --- Mobile Menu Overlay --- */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-t border-gray-900 flex flex-col p-6 space-y-4 lg:hidden animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a key={link} href="#" className="text-sm font-bold tracking-widest hover:text-yellow-400">
              {link}
            </a>
          ))}
          <button className="bg-[#FFD541] text-black px-6 py-3 rounded-md text-[11px] font-bold tracking-widest">
            GET A QUOTE
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;