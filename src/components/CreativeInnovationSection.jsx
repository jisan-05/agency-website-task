
import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Define the award data
const awardsData = [
  { title: "BEST DESIGNER AWARDS", company: "AWWWARDS", year: "2025" },
  { title: "PEAKY UI DESIGNER", company: "GOOGLE", year: "2024" },
  { title: "CREAT IN UX", company: "APPLE", year: "2023" },
  { title: "BEST WEBSITE PICK", company: "MICROSOFT", year: "2022" },
  { title: "NELSON UI & UX DESIGNER", company: "SAMSUNG", year: "2021" },
];

// --- Animation Variants ---

// 1. Simple fade-up reveal (for trophy, image, list items)
const fadeUpVariant = {
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.33, 1, 0.68, 1] // Custom cubic-bezier for a smooth feel
    } 
  },
  hidden: { opacity: 0, y: 30 }
};

// 2. Staggered container for list items
const listContainerVariant = {
  visible: {
    transition: {
      staggerChildren: 0.1, // Delays each child's animation
    },
  },
};

// 3. Staggered container for heading words
const headingContainerVariant = {
  visible: {
    transition: {
      staggerChildren: 0.03, // Faster stagger for rapid text reveal
    },
  },
};

// 4. Word-by-word fade animation
const wordVariant = {
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  hidden: { opacity: 0.1 }, // Starts faded but not fully invisible
};

// Helper to split text into animated words
const AnimatedHeading = ({ text }) => {
  return (
    <motion.h2
      className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight max-w-4xl text-black leading-tight"
      variants={headingContainerVariant}
    >
      {text.split(' ').map((word, index) => (
        <motion.span key={index} variants={wordVariant} className="inline-block mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.h2>
  );
};

// --- Main Component ---

const CreativeInnovationSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  // Trigger animations when the component enters view
  React.useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <section 
      className="min-h-screen bg-[#F5F5F5] py-20 px-6 md:px-12 lg:px-24 font-sans relative overflow-hidden" 
      ref={ref}
    >
      {/* Container to align elements relative to grid */}
      <div className="max-w-480 mx-auto grid grid-cols-12 gap-x-12 relative z-10">
        
        {/* --- Top Trophy Icon --- */}
        <motion.div 
          className="col-span-12 flex justify-center mb-24"
          initial="hidden"
          animate={controls}
          variants={fadeUpVariant}
        >
          <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center p-4">
            {/* Simple Trophy Icon Representation */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full text-gray-300">
              <path d="M6 9c0 0 .5-3 1-4.5S8.5 2 12 2s4.5 1 5 2.5S18 9 18 9M18 9c0 1.5-1.5 3-1.5 3m0 0C16 13 15 14 12 14s-4-1-4.5-2m0 0C6 10.5 6 9 6 9" />
              <path d="M12 14v4M8 22h8" strokeLinecap="round"/>
            </svg>
          </div>
        </motion.div>

        {/* --- Left Column (Image & Link) --- */}
        <motion.div 
          className="col-span-12 lg:col-span-4 lg:col-start-2 mb-16 lg:mb-0"
          initial="hidden"
          animate={controls}
          variants={fadeUpVariant}
        >
          <div className=" rounded-3xl aspect-2/2 overflow-hidden group mb-6">
            <img 
              src="/side.png" // Replace with your image
              alt="Team members walking on bridge"
              className="w-1/2 h-1/2 object-cover transition-transform duration-700 ease-out group-hover:scale-105 rounded-4xl"
            />
          </div>
          <a href="#rewards" className="text-xs font-bold uppercase tracking-widest text-black/70 hover:text-black transition-colors">

            GET REWARDS
            
          </a>
        </motion.div>

        {/* --- Right Column (Heading & Awards List) --- */}
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 space-y-24">
          
          {/* Animated Heading */}
          <motion.div initial="hidden" animate={controls}>
            <AnimatedHeading text="Driven by passion and grounded in expertise, our team turns bold ideas into reality, leading the way in creative innovation." />
          </motion.div>

          {/* Awards List */}
          <motion.ul 
            className="space-y-0"
            initial="hidden"
            animate={controls}
            variants={listContainerVariant}
          >
            {awardsData.map((award, index) => (
              <motion.li 
                key={index} 
                variants={fadeUpVariant}
                // Hover animation: subtle lift and shadow
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group border-t border-gray-100 hover:bg-white transition-colors rounded-xl px-2 relative"
              >
                {/* Border Bottom simulation to avoid jumping */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100 group-last:bg-transparent"></div>
                
                <a href="#" className="grid grid-cols-12 gap-x-4 items-center py-7 text-sm">
                  {/* Award Title */}
                  <span className="col-span-6 font-bold uppercase tracking-widest text-black group-hover:pl-2 transition-all">
                    {award.title}
                  </span>
                  
                  {/* Company */}
                  <span className="col-span-4 uppercase tracking-wider text-black/50 font-semibold group-hover:text-black transition-colors">
                    {award.company}
                  </span>
                  
                  {/* Year */}
                  <span className="col-span-2 text-right text-gray-400 font-mono">
                    {award.year}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>

        </div>

      </div>
      
      {/* Floating dot UI element (optional) */}
      <div className=" lg:block fixed right-12 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-black flex items-center justify-center p-3 opacity-30">
        <div className="w-full h-full bg-black rounded-full"></div>
      </div>
    </section>
  );
};

export default CreativeInnovationSection;