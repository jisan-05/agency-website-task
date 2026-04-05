import React from 'react';
import { Plus } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="min-h-[50vh] bg-[#0a0a0a] text-white flex items-center justify-center p-6 md:p-12">
      {/* Background Texture Overlay (Optional) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10">
        
        {/* Left Column: Content */}
        <div className="space-y-12">
          <div>
            <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold">Get in Touch</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium mt-6 leading-tight">
              Tell us about your project — whether it's a website, SEO, or marketing.
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-2 text-gray-500 uppercase tracking-wider text-[10px] font-bold mb-3">
                <span className="w-4 h-4 border border-gray-600 rounded-full flex items-center justify-center">💬</span>
                Talk to us
              </div>
              <p className="text-gray-400 text-sm">Work and general inquiries</p>
              <p className="text-xl mt-1">+123 456 789 00</p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-gray-500 uppercase tracking-wider text-[10px] font-bold mb-3">
                <span className="text-gray-600">📍</span>
                Post Address
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                541 Melville Ave, Palo Alto, CA<br />
                94301, United States
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 text-black">
          <h2 className="text-2xl font-semibold mb-8">Have a project in mind?</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                className="w-full bg-gray-100 rounded-xl p-4 text-xs font-bold outline-none focus:ring-1 focus:ring-black transition-all"
              />
              <input 
                type="email" 
                placeholder="BUSINESS EMAIL" 
                className="w-full bg-gray-100 rounded-xl p-4 text-xs font-bold outline-none focus:ring-1 focus:ring-black transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-500 ml-1">Budget</label>
                <select className="w-full bg-gray-100 rounded-xl p-4 text-xs font-bold appearance-none outline-none cursor-pointer">
                  <option>$1000 - $5000</option>
                  <option>$5000 - $10000</option>
                  <option>$10000+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-500 ml-1">Service</label>
                <select className="w-full bg-gray-100 rounded-xl p-4 text-xs font-bold appearance-none outline-none cursor-pointer">
                  <option>CONSULTANCY</option>
                  <option>WEB DESIGN</option>
                  <option>SEO</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <textarea 
                placeholder="MESSAGE" 
                rows="4"
                className="w-full bg-gray-100 rounded-xl p-4 text-xs font-bold outline-none focus:ring-1 focus:ring-black transition-all resize-none"
              ></textarea>
            </div>

            <button className="flex items-center gap-4 group mt-4">
              <div className="bg-black text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                <Plus size={20} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Let's Talk</span>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;