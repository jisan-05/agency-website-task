import React from 'react';

const TeamSection = () => {
  const designTeam = [
    {
      name: 'Nicolas K. Ellington',
      role: 'FOUNDER',
      image: 'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img1-min-450x450.png', // Replace with your image path
      social: { facebook: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Carlos E. Ashcroft',
      role: 'CEO',
      image: 'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img2-min-450x450.png', // Replace with your image path
      social: { facebook: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Leonardo F. Ashton',
      role: 'UX DESIGNER',
      image: 'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img3-min-450x450.png', // Replace with your image path
      social: { facebook: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Ricardo P. Winslow',
      role: 'UI DESIGNER',
      image: 'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img4-min-450x450.png', // Replace with your image path
      social: { facebook: '#', twitter: '#', linkedin: '#' },
    },
  ];

  return (
    <div className="bg-stone-50 min-h-screen p-8 md:p-16 text-stone-800 w-[1200px] mx-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        {/* Left Section */}
        <div className="md:w-1/3 flex flex-col gap-8">
          <div>
            <span className="text-xs text-stone-500 tracking-widest uppercase">Our Avengers</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight">
              Meet with our team member
            </h1>
          </div>
          
          <div className="flex gap-4 border-b border-stone-200">
            <button className="text-sm font-semibold text-sky-600 border-b-2 border-sky-600 pb-2">DESIGN TEAM</button>
            <button className="text-sm text-stone-500 hover:text-sky-600 pb-2">DEVELOPMENT TEAM</button>
          </div>

          <p className="text-stone-600 leading-relaxed">
            What began over coffee-fueled brainstorming sessions has grown into a thriving digital agency dedicated to helping brands stand out.
          </p>

          <button className="self-start flex items-center gap-2 text-sky-600 font-medium hover:text-sky-700 transition-colors">
            <span className="bg-sky-100 p-2 rounded-full">+</span>
            Join With Us
          </button>

          <img 
            src="/team.png" // Replace with your image path
            alt="Team on bridge" 
            className="w-full h-auto rounded-3xl object-cover mt-8"
          />
        </div>

        {/* Right Section - Grid */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {designTeam.map((member, index) => (
            <div key={index} className="flex flex-col items-center gap-4 text-center">
              <div className="relative group overflow-hidden rounded-3xl w-60 aspect-[5/5.5] bg-stone-100">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover rounded-3xl"
                />
                {/* Overlay with Social Icons */}
                <div className="absolute inset-x-0 bottom-0 bg-white p-4 flex flex-col items-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">{member.role}</p>
                  <div className="flex gap-3 mt-3 text-stone-500">
                    <a href={member.social.facebook} className="hover:text-sky-600">Facebook</a>
                    <a href={member.social.twitter} className="hover:text-sky-600">Twitter</a>
                    <a href={member.social.linkedin} className="hover:text-sky-600">Linkedin</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;