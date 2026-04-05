import { PortfolioCard } from "./PortfolioCard";

export const PortfolioSection = () => {
  const projects = [
    { image: "car.png", title: "Aldan Branding", categories: ["Branding", "UX"], year: "2025" },
    { image: "apple.png", title: "Aldan Branding", categories: ["Branding", "Module", "Product", "UX", "Website"], year: "2025" },
    { image: "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img3.webp", title: "Aldan Branding", categories: ["Branding", "UX"], year: "2025", fullWidth: true },
     { image: "run.png", title: "Aldan Branding", categories: ["Branding", "UX"], year: "2025" },
    { image: "light.png", title: "Aldan Branding", categories: ["Branding", "Module", "Product", "UX", "Website"], year: "2025" },
    
  ];

  return (
    <section className="bg-white py-24 px-6 md:px-20 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-medium max-w-xl leading-tight">
          Strategy to build powerful digital solutions.
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {projects.map((p, index) => (
          <PortfolioCard 
            key={index} 
            {...p} 
            isFullWidth={p.fullWidth} 
          />
        ))}
      </div>

      <div className="flex justify-center mt-20">
        <button className="flex items-center gap-4 group">
          <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
            <span className="text-xl">+</span>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em]">More Works</span>
        </button>
      </div>
    </section>
  );
};

export default PortfolioSection;