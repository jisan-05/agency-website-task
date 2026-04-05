import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Set 2nd item open by default

  const faqs = [
    {
      question: "What is artificial intelligence (AI)?",
      answer: "AI is the simulation of human intelligence processes by machines, especially computer systems.",
    },
    {
      question: "How does AI improve business efficiency?",
      answer: "Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=400&q=80",
      hasButton: true
    },
    {
      question: "How long does AI implementation take?",
      answer: "Timeline varies based on project scope, typically ranging from 3 to 6 months.",
    },
    {
      question: "What industries can benefit from AI?",
      answer: "Virtually every sector, including healthcare, finance, retail, and manufacturing.",
    },
    {
      question: "What are the costs of AI solutions?",
      answer: "Costs are tailored to specific business needs and the complexity of the integration.",
    }
  ];

  return (
    <section className="bg-[#f9f9f9] py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-500">FAQ & GET ANSWER</span>
            <p className="mt-20 text-gray-600 max-w-xs">
              Don't found anything yet. Feel free to ask anything. <a href="#" className="underline font-semibold text-black">Let's Talk</a>
            </p>
          </div>
          
          <div className="mt-8">
            <img 
              src="faq.png" 
              alt="Team member" 
              className="rounded-2xl w-64 h-80 object-cover shadow-sm"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7">
          <h2 className="text-5xl font-medium leading-tight mb-12 text-black">
            Have more questions?<br />We’ve answers.
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-gray-50"
                >
                  <span className={`text-lg font-medium ${activeIndex === index ? 'text-black' : 'text-gray-700'}`}>
                    {faq.question}
                  </span>
                  <div className={`p-1 rounded-full transition-colors ${activeIndex === index ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>
                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 flex flex-col md:flex-row gap-6 items-start">
                        {faq.image && (
                          <img 
                            src={faq.image} 
                            alt="Answer visual" 
                            className="w-full md:w-56 h-32 object-cover rounded-xl"
                          />
                        )}
                        <div className="flex-1">
                          <p className="text-gray-500 leading-relaxed text-sm">
                            {faq.answer}
                          </p>
                          {faq.hasButton && (
                            <button className="mt-6 flex items-center gap-3 group">
                              <div className="bg-black text-white p-2 rounded-full group-hover:scale-110 transition-transform">
                                <Plus size={16} />
                              </div>
                              <span className="text-xs font-bold tracking-tighter uppercase">Get In Touch</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;