import React from 'react';
import { Shield, Sparkles, Zap, Search } from 'lucide-react';

const Experience = () => {
  const points = [
    { icon: Shield, title: "Strategy", summary: "Inspirational through intensive brainstorming." },
    { icon: Sparkles, title: "Cooperation", summary: "Promoting synergy in business relations." },
    { icon: Zap, title: "Solution", summary: "Providing valid and fast legal resolutions." },
    { icon: Search, title: "Research", summary: "In-depth case analysis for excellence." },
  ];

  return (
    <section className="py-24 bg-brand-offwhite border-t border-gray-100">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div className="lg:w-1/2 space-y-12">
            <div className="animate-fade-up">
              <span className="section-subtitle">Your Business is Safe with Benke</span>
              <h2 className="text-5xl lg:text-7xl font-serif font-black text-brand-navy uppercase tracking-tight leading-[0.9] mt-6 mb-12">
                Experienced<br />
                <span className="text-brand-gold italic">And Trusted</span>
              </h2>
            </div>
            
            <div className="space-y-8 text-sm text-[#666] leading-relaxed uppercase tracking-tighter">
              <p>Our attorneys think like business people. Many of our lawyers have backgrounds in business, giving us a unique appreciation of the difficult challenges our clients face on a daily and long-term basis.</p>
              <p>We view our role as far more than just that of a legal advisor — we are an extension of our clients' business, whether the matter is business-related or of a personal nature. Our attorneys take an interest in every stage of the project, helping to achieve our clients' goals and guidance they may need to overcome obstacles and achieve their objectives.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pt-12">
              {points.map((p, i) => (
                <div key={i} className="text-center group animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
                   <div className="w-16 h-16 border border-brand-gold/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-gold transition-all duration-300">
                      <p.icon className="w-6 h-6 text-brand-gold group-hover:text-white transition-colors" />
                   </div>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy group-hover:text-brand-gold transition-colors">{p.title}</h4>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative min-h-[500px] overflow-hidden group">
             <div className="absolute inset-x-0 bottom-0 top-1/4 bg-brand-navy z-0"></div>
             <img 
               src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
               alt="Corporate Portrait" 
               className="relative z-10 w-full h-[600px] object-cover contrast-[1.1] saturate-[0.8] grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
             />
             <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity z-10 p-12 flex flex-col justify-end text-white">
                 <p className="text-xs font-black uppercase tracking-[0.3em] mb-4 text-brand-gold">Our Vision</p>
                 <h3 className="text-4xl font-serif font-black uppercase tracking-widest uppercase tracking-tight italic">Excellence in every detail.</h3>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
