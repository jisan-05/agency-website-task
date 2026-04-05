import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  // Use MotionValues to track mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply a spring effect for the "smooth/laggy" feel
  const springConfig = { damping: 25, stiffness: 200 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      // Offset by half the width/height of the cursor (12px) 
      // so the dot is exactly under the tip
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
      }}
    >
      {/* Outer Circle */}
      <div className="absolute inset-0 border border-black/30 rounded-full"></div>
      
      {/* Inner Dot */}
      <div className="w-1 h-1 bg-black rounded-full"></div>
    </motion.div>
  );
};

export default CustomCursor;