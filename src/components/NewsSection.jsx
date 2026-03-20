import React from 'react';

const NewsSection = () => {
  const newsItems = [
    {
      id: 1,
      title: "Sustainable Innovation Initiatives for 2024",
      date: "Oct 24, 2023",
      category: "Innovation",
      summary: "Yogesh Benke discusses the path towards a more sustainable future through technology.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 2,
      title: "Leadership Summit Highlights & Key Takeaways",
      date: "Nov 12, 2023",
      category: "Leadership",
      summary: "Key moments from the recent summit where Yogesh Benke shared his insights on team building.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 3,
      title: "Community Growth: A Vision for the Next Decade",
      date: "Dec 05, 2023",
      category: "Community",
      summary: "Building networks that empower everyone to succeed through collaboration and vision.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section id="news" className="py-32 bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
          <div className="max-w-xl animate-fade-up">
            <span className="section-subtitle">News & Media Articles</span>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-brand-navy uppercase tracking-tight leading-[0.9] mt-6">
              Latest<br />
              <span className="text-brand-gold italic">Insights</span>
            </h2>
          </div>
          <button className="btn-gold animate-fade-up delay-100">View All News</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-100 shadow-2xl">
          {newsItems.map((item, i) => (
            <div key={item.id} className="group bg-white p-1 pb-0 border-r border-gray-100 last:border-0 hover:bg-brand-gold transition-all duration-500 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-5 py-2 bg-brand-navy text-white text-[10px] font-black uppercase tracking-widest shadow-xl">{item.category}</span>
                </div>
              </div>
              <div className="p-10">
                <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4 group-hover:text-white/80 transition-colors uppercase tracking-widest">
                  {item.date}
                </p>
                <h3 className="text-2xl font-serif font-black mb-6 group-hover:text-white transition-colors line-clamp-2 leading-tight uppercase tracking-tight">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-8 group-hover:text-white/70 leading-relaxed transition-colors font-medium">{item.summary}</p>
                <button className="text-[11px] font-black uppercase tracking-widest text-brand-gold group-hover:text-white flex items-center gap-3 transition-colors border-t border-gray-100 group-hover:border-white/10 pt-6 w-full">
                  Read Full Story 
                  <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
