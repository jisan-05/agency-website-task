import React, { useRef, useEffect } from 'react';
import { Particle } from './Particle';

const Banner = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null, radius: 120 });
  const ctxRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctxRef.current = ctx;

    // Set canvas dimensions
    const size = 800;
    canvas.width = size;
    canvas.height = size;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    // Mouse move handler
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = size / rect.width;
      const scaleY = size / rect.height;
      
      mouseRef.current = {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
        radius: 120
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null, radius: 120 };
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Initialize particles from image
    const initParticles = () => {
      const image = new Image();
      image.src = '/logo.png';
      image.crossOrigin = 'Anonymous';

      image.onload = () => {
        // Draw image to canvas
        ctx.drawImage(image, 0, 0, size, size);
        
        // Get pixel data
        const imageData = ctx.getImageData(0, 0, size, size);
        const data = imageData.data;
        
        // Clear canvas
        ctx.clearRect(0, 0, size, size);
        
        const newParticles = [];
        const step = 2; // Pixel step
        
        // Create particles from non-transparent pixels
        for (let y = 0; y < size; y += step) {
          for (let x = 0; x < size; x += step) {
            const index = (y * size + x) * 4;
            if (data[index + 3] > 128) {
              newParticles.push(new Particle(
                x, y,
                `rgb(${data[index]},${data[index + 1]},${data[index + 2]})`
              ));
            }
          }
        }
        
        particlesRef.current = newParticles;
      };
    };

    // Animation loop
    const animate = () => {
      if (!ctxRef.current) return;
      
      // Clear with trail effect for smoothness
      ctxRef.current.fillStyle = 'rgba(5, 5, 5, 0.3)';
      ctxRef.current.fillRect(0, 0, 800, 800);
      
      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      
      // Update all particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(mouse);
        particles[i].draw(ctxRef.current);
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    initParticles();
    
    // Small delay to ensure particles are loaded
    setTimeout(() => {
      animate();
    }, 100);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#050505] flex items-center overflow-hidden font-sans">
      <div className="container mx-auto px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center z-10">
        {/* Left Side Content */}
        <div className="max-w-2xl">
          <p className="text-[#FFD700] text-[12px] uppercase tracking-[0.3em] font-semibold mb-6">
            Top Rated and Award Winning
          </p>

          <h1 className="text-white text-[55px] font-bold leading-[1.1] mb-8">
            Digital Marketing Agency <br />
            <span className="text-[40px]">
              That <span className="relative border-yellow-50">
              Delivers Results
              <span className="absolute bottom-2 left-0 w-full h-[1.5px] bg-white"></span>
            </span>
            </span>
          </h1>

          <p className="text-zinc-400 text-[16px] leading-[1.7] mb-10 max-w-lg">
            Experience transformative results with our internationally recognized Full Service Digital Marketing Agency, renowned for blending innovation and expertise to elevate your brand's online presence.
          </p>

          <div className="flex w-full max-w-lg mb-16 gap-5 shadow-2xl">
            <input 
              type="text" 
              placeholder="Enter Website Address" 
              className="bg-[#111] border h-12 rounded border-yellow-400 flex-1 px-6 py-5 text-white outline-none focus:border-yellow-500 transition-all text-sm"
            />
            <button className="bg-[#FFD700] h-12 rounded text-center flex items-center text-black font-bold px-8 py-5 hover:bg-yellow-400 transition-colors text-xs tracking-tighter">
              GET MY FREE PROPOSAL
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex gap-10 items-start">
            <div className="text-white">
               <span className="text-sm font-bold block">★ Trustpilot</span>
               <span className="text-[11px] text-zinc-500 font-medium">4.9/5 (98 Reviews)</span>
            </div>
            <div className="text-white">
               <span className="text-sm font-bold block">Google</span>
               <span className="text-[11px] text-zinc-500 font-medium">4.9/5 (64 Reviews)</span>
            </div>
            <div className="text-white">
               <span className="text-sm font-bold block">GoodFirms</span>
               <span className="text-[11px] text-zinc-500 font-medium">5/5 (61 Reviews)</span>
            </div>
            <div className="text-white">
               <span className="text-sm font-bold block">Clutch</span>
               <span className="text-[11px] text-zinc-500 font-medium">5/5 (65 Reviews)</span>
            </div>
          </div>
        </div>

        {/* Right Side Animation */}
        <div className="hidden lg:block relative w-full h-[600px]">
          <canvas 
            ref={canvasRef} 
            className="absolute top-0 left-0 w-full h-full"
            style={{ background: '#050505', borderRadius: '10px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;