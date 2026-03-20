import React, { useState } from 'react';

const Gallery = () => {
  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&q=80&w=800", title: "Global Summit Meet", category: "Innovation" },
    { id: 2, src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800", title: "Project Launch Event", category: "Community" },
    { id: 3, src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800", title: "Business Networking", category: "Engagement" },
    { id: 4, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", title: "Team Collaboration", category: "Corporate" },
    { id: 5, src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", title: "Community Workshops", category: "Engagement" },
    { id: 6, src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800", title: "Innovation Awards", category: "Innovation" },
  ];

  const categories = ["All", "Innovation", "Engagement", "Community", "Corporate"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/[0.05] skew-x-12 -translate-x-1/2"></div>
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
          <div className="max-w-xl animate-fade-up">
            <span className="section-subtitle text-white/40 before:bg-white/40">Visual Portfolio</span>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-white uppercase tracking-tight leading-[0.9] mt-6">
              Moments of<br />
              <span className="text-brand-gold italic">Impact</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-3 animate-fade-up delay-100">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-none font-black text-[10px] uppercase tracking-widest transition-all duration-300 border ${
                  activeCategory === cat 
                  ? "bg-brand-gold border-brand-gold text-white shadow-xl shadow-brand-gold/20" 
                  : "bg-transparent border-white/20 text-white/70 hover:border-brand-gold hover:text-brand-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/5 shadow-2xl">
          {filteredImages.map((img, i) => (
            <div key={img.id} className="group relative aspect-[4/5] overflow-hidden cursor-pointer border-r border-b border-white/5 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.1}s` }}>
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 grayscale-[0.8] group-hover:grayscale-0 contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 uppercase tracking-widest">{img.category}</span>
                <h3 className="text-white text-3xl font-serif font-black uppercase tracking-tight mb-6 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 italic leading-tight">{img.title}</h3>
                <div className="border-t border-white/20 pt-8 mt-2 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold">View Project Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-16 bg-brand-gold rounded-none text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
             <span className="uppercase text-[11px] font-black tracking-[0.3em] mb-4 text-white/70">Connect with Yogesh Benke</span>
             <h3 className="text-4xl md:text-5xl font-serif font-black text-white uppercase tracking-tight mb-10 leading-tight italic">Together, we can bridge the gap from ideas to reality.</h3>
             <button className="whitespace-nowrap bg-brand-navy hover:bg-white hover:text-brand-navy text-white font-black py-4.5 px-12 rounded-none transition-all duration-300 shadow-2xl flex items-center gap-4 uppercase tracking-widest text-xs group/btn">
              Follow LinkedIn Account
              <span className="group-hover/btn:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
