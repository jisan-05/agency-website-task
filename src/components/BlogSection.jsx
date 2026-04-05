import React from 'react';

const BlogSection = () => {
  const posts = [
    {
      id: 1,
      tag: "WEB3",
      date: "NOV 07, 2025",
      title: "Seamless user interfaces, crafted with intent.",
      image: "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img3-800x800.webp",
      theme: "dark"
    },
    {
      id: 2,
      tag: "WEB3",
      date: "NOV 07, 2025",
      title: "Creative web platforms, designed for growth.",
      image: "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img2-800x800.webp",
      theme: "light"
    },
    {
      id: 3,
      tag: "WEB3",
      date: "NOV 07, 2025",
      title: "Immersive virtual journeys, built with precision",
      image: "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img1-800x800.webp",
      theme: "dark"
    }
  ];

  return (
    <section className="bg-[#F5F5F5] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Insights</span>
          <h2 className="text-4xl md:text-5xl font-medium text-black">Company blog & updates</h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
          
          {/* Column 1 */}
          <div className="md:row-span-3 grid grid-rows-subgrid gap-6">
            <div className="row-span-1 bg-[#0D0D0D] text-white p-8 rounded-[2rem] flex flex-col justify-center">
              <div className="flex gap-4 text-[10px] font-bold mb-4 opacity-60">
                <span>{posts[0].tag}</span>
                <span>{posts[0].date}</span>
              </div>
              <h3 className="text-xl leading-snug">{posts[0].title}</h3>
            </div>
            <div className="row-span-2 rounded-[2rem] overflow-hidden">
              <img src={posts[0].image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="team" />
            </div>
          </div>

          {/* Column 2 (Center - Shifted) */}
          <div className="md:row-span-3 grid grid-rows-subgrid gap-6">
            <div className="row-span-2 rounded-[2rem] overflow-hidden">
              <img src={posts[1].image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="team" />
            </div>
            <div className="row-span-1 bg-white text-black p-8 rounded-[2rem] flex flex-col justify-center">
              <div className="flex gap-4 text-[10px] font-bold mb-4 text-gray-400">
                <span>{posts[1].tag}</span>
                <span>{posts[1].date}</span>
              </div>
              <h3 className="text-xl leading-snug font-medium">{posts[1].title}</h3>
            </div>
          </div>

          {/* Column 3 */}
          <div className="md:row-span-3 grid grid-rows-subgrid gap-6">
            <div className="row-span-1 bg-[#0D0D0D] text-white p-8 rounded-[2rem] flex flex-col justify-center">
              <div className="flex gap-4 text-[10px] font-bold mb-4 opacity-60">
                <span>{posts[2].tag}</span>
                <span>{posts[2].date}</span>
              </div>
              <h3 className="text-xl leading-snug">{posts[2].title}</h3>
            </div>
            <div className="row-span-2 rounded-[2rem] overflow-hidden">
              <img src={posts[2].image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="team" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogSection;