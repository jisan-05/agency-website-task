import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Nicolas K. Ellington",
    role: "IT Specialist",
    text: "As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog.",
    stars: 5,
    company: "GREAT DESIGN SOLUTIONS",
    animType: "outer" // Middle to Top/Bottom
  },
  {
    id: 2,
    name: "Julian T. Beaumont",
    role: "IT Specialist",
    text: "As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog.",
    stars: 5,
    company: "GREAT DESIGN SOLUTIONS",
    animType: "middle" // Top/Bottom to Middle
  },
  {
    id: 3,
    name: "Felipe D. Hawthorne",
    role: "IT Specialist",
    text: "As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog.",
    stars: 5,
    company: "GREAT DESIGN SOLUTIONS",
    animType: "outer" // Middle to Top/Bottom
  }
];

const TestimonialCard = ({ item }) => {
  const isMiddle = item.animType === "middle";

  return (
    <div className={`relative group overflow-hidden rounded-[2.5rem] cursor-pointer bg-[#F5F5F5] p-2 transition-all duration-500
      ${!isMiddle ? 
        // First & Last: Expand from center to Top/Bottom
        "before:content-[''] before:absolute before:inset-0 before:bg-[#111111] before:transition-transform before:duration-700 before:ease-in-out before:origin-center before:scale-y-0 hover:before:scale-y-100" 
        : 
        // Middle: Top and Bottom sliding to Middle
        "before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1/2 before:bg-[#111111] before:transition-transform before:duration-700 before:ease-in-out before:-translate-y-full hover:before:translate-y-0 " +
        "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1/2 after:bg-[#111111] after:transition-transform after:duration-700 after:ease-in-out after:translate-y-full hover:after:translate-y-0"
      }`}>
      
      <div className="relative z-20 flex flex-col gap-2 h-full">
        
        {/* Name/Role Box */}
        <div className="bg-white rounded-[2rem] p-6 transition-all duration-500 group-hover:bg-transparent border border-transparent group-hover:border-white/10">
          <h3 className="font-bold text-lg text-gray-900 group-hover:text-white transition-colors duration-500">
            {item.name}
          </h3>
          <p className="text-sm text-gray-400 font-medium group-hover:text-gray-500 transition-colors duration-500">
            {item.role}
          </p>
        </div>

        {/* Review Box */}
        <div className="bg-white rounded-[2rem] p-8 flex-grow transition-all duration-500 group-hover:bg-transparent border border-transparent group-hover:border-white/10">
          <div className="flex mb-4 gap-0.5">
            {[...Array(item.stars)].map((_, i) => (
              <span key={i} className="text-orange-500 text-sm">★</span>
            ))}
          </div>
          
          <p className="text-[17px] leading-relaxed text-gray-800 group-hover:text-white transition-colors duration-500 font-medium">
            " {item.text} "
          </p>
          
          <div className="mt-10 pt-6 border-t border-gray-100 group-hover:border-white/10 transition-colors duration-500">
            <p className="text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase group-hover:text-gray-500">
              " {item.company} "
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default function TestimonialSection() {
  return (
    <div className="bg-white min-h-screen py-24 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-end mb-24 text-right">
          <h2 className="text-4xl md:text-5xl font-normal text-gray-900 leading-[1.05] tracking-tight max-w-4xl">
            Accelerating growth, and unlocking new potential. 
            <span className="inline-flex items-center align-middle mx-4">
              <div className="flex -space-x-4">
                <img className="w-14 h-14 rounded-full border-4 border-white bg-gray-200 object-cover" src="https://i.pravatar.cc/150?u=11" alt="user" />
                <img className="w-14 h-14 rounded-full border-4 border-white bg-gray-300 object-cover" src="https://i.pravatar.cc/150?u=12" alt="user" />
                <img className="w-14 h-14 rounded-full border-4 border-white bg-gray-400 object-cover" src="https://i.pravatar.cc/150?u=13" alt="user" />
              </div>
            </span>
            Let's build your brand—together.
          </h2>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </div>
  );
}