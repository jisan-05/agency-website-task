import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ExpertiseAccordion = () => {
  const [expanded, setExpanded] = useState(0);

  const services = [
    {
      id: 0,
      title: "User Interface & Experience Design",
      description: "From brand strategy to immersive digital experiences, we offer end-to-end creative solutions...",
      tags: ["BRANDING", "MAGAZINE", "PRODUCT"],
      image: "web.png"
    },
    { id: 1, title: "Web Development", description: "High-performance websites built with the latest tech.", tags: ["REACT", "NEXTJS"], image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000" },
    { id: 2, title: "Search Engine Optimization", description: "Helping your brand reach the top of search results.", tags: ["SEO", "MARKETING"], image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1000" },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-medium text-center mb-20 leading-none">
          Company <br /> <span className="text-gray-500">expertise</span>
        </h2>

        <div className="border-t border-white/10">
          {services.map((service) => (
            <div key={service.id} className="border-b border-white/10">
              <button
                onClick={() => setExpanded(expanded === service.id ? null : service.id)}
                className="w-full py-10 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-8">
                   <div className={`w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-colors ${expanded === service.id ? 'bg-white text-black' : 'group-hover:bg-white group-hover:text-black'}`}>
                    {expanded === service.id ? '−' : '+'}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-light">{service.title}</h3>
                </div>
              </button>

              <AnimatePresence>
                {expanded === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-12 md:pl-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                      <div>
                        <p className="text-gray-400 text-lg max-w-md mb-8">{service.description}</p>
                        <div className="flex gap-3">
                          {service.tags.map(tag => (
                            <span key={tag} className="text-[10px] font-bold border border-white/20 px-4 py-2 rounded-full uppercase tracking-widest">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="rounded-3xl overflow-hidden h-64 shadow-2xl"
                      >
                        <img src={service.image} className="w-full h-full object-cover" alt={service.title} />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};