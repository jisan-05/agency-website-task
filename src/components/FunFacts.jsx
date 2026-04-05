export const FunFacts = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left: Big Image */}
        <div className="md:col-span-5 rounded-[2.5rem] overflow-hidden h-[600px]">
          <img src="men.png" className="w-full h-full object-cover " alt="team" />
        </div>

        {/* Right: Text & Bento Grid */}
        <div className="md:col-span-7 flex flex-col gap-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Fun Facts</span>
            <h2 className="text-3xl md:text-4xl font-medium mt-6 leading-tight">
              Consistently delivering impactful results through a perfect blend of design and functionality.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: 2k+ */}
            <div className="bg-[#f9f9f9] p-10 rounded-[2.5rem] relative overflow-hidden">
                <h4 className="text-6xl font-light">2k<span className="text-gray-300">+</span></h4>
                <p className="text-gray-500 text-sm mt-2">Successful projects completed</p>
                <div className="mt-10 flex gap-2">
                    <img src="2k.png" alt="2k+" className="rounded-2xl" />
                </div>
            </div>

            {/* Card 2: Rating */}
            <div className="bg-[#f9f9f9] p-10 rounded-[2.5rem]">
              <div className="flex text-orange-400 mb-4 text-xl">★★★★★</div>
              <h4 className="text-6xl font-light">4.9/5</h4>
              <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                We offer end-to-end creative solutions that make brands unforgettable.
              </p>
              <button className="mt-6 flex items-center gap-2 group">
                 <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs">+</div>
                 <span className="text-[10px] font-bold uppercase tracking-widest">Hire us now</span>
              </button>
              <div>
                <img src="5+.png" className="rounded-2xl mt-10" alt="" />
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
};