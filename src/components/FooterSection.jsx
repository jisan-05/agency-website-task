import React from 'react';

// Using simple SVGs to ensure NO "Missing Export" errors
const Icons = {
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Twitter: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-1 2.17-2 2.85c.95.11 1.07-.4 1.07-.4-.91.39-1.97.74-3.07.67C16.82 6.15 15.38 5 13.73 5c-3.13 0-5.67 2.54-5.67 5.67 0 .44.05.87.15 1.29C4.48 11.66 1.7 8.14 1.7 8.14c0 0-1.07 1.84-.13 4.1.84 2.01 2.4 3.03 2.4 3.03 0 0-1.42-.04-2.61-.71v.07c0 2.8 1.99 5.14 4.64 5.67-.48.13-.99.2-1.51.2-.37 0-.73-.04-1.08-.1.74 2.3 2.88 3.97 5.41 4.02-2.14 1.68-4.83 2.68-7.76 2.68-.5 0-1-.03-1.49-.09 2.56 1.64 5.6 2.59 8.87 2.59 10.64 0 16.46-8.82 16.46-16.46 0-.25 0-.5-.01-.75.76-.55 1.41-1.24 1.93-2.02z"/></svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  ),
  Linkedin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  )
};

const FooterSection = () => {
  return (
    <footer className="bg-[#0b0b0b] text-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Top Hero Section --- */}
        <div className="flex flex-col items-center mb-32 relative">
          <h2 className="text-[14vw] md:text-[10vw] font-medium leading-[0.8] tracking-tighter">
            Let's
          </h2>
          <div className="flex items-center gap-4 md:gap-10">
            <h2 className="text-[14vw] md:text-[10vw] font-medium leading-[0.8] tracking-tighter text-neutral-800">
              talk now
            </h2>
            
            {/* Rotating Badge */}
            <div className="relative w-20 h-20 md:w-32 md:h-32 flex items-center justify-center">
              <div className="absolute inset-0 border border-neutral-800 rounded-full animate-[spin_10s_linear_infinite]"></div>
              <p className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-center px-2">
                Get In Touch • Get In Touch •
              </p>
            </div>
          </div>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-900 pb-20">
          
          {/* Column 1: Image & Logo */}
          <div className="md:col-span-4 space-y-6">
            <div className="rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 aspect-[6/5]">
              <img 
                src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-645x500.jpg" 
                alt="Modern Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-7xl font-serif italic opacity-10 pointer-events-none">Floka</h3>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-4 flex flex-col space-y-5">
            {['About Us', 'Journal', 'Faq', 'Get In Touch', 'Careers'].map((link) => (
              <a 
                key={link} 
                href="#" 
                className="text-4xl md:text-5xl font-light hover:translate-x-4 transition-transform duration-300 w-fit"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Column 3: Info & Socials */}
          <div className="md:col-span-4 space-y-10">
            <p className="text-neutral-400 text-lg leading-relaxed max-w-sm">
              At <span className="text-white">Floka</span>, we believe furniture should be more than just functional—it should tell your story. With a focus on timeless design.
            </p>

            <div className="space-y-4">
              <a href="mailto:info@floka-design.com" className="text-xl block hover:text-neutral-400 transition-colors">
                info@floka-design.com
              </a>
              <p className="text-xl">+123 (456 789 00)</p>
              <p className="text-neutral-500">12/A, Boston Tower, NYC</p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[Icons.Facebook, Icons.Twitter, Icons.Instagram, Icons.Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-12 h-12 border border-neutral-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* --- Bottom Footer --- */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-sm gap-4">
          <p>Copyright © 2026 Case-Themes</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Condition</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;