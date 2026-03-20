import React from 'react';
import portrait from '../assets/profile-executive.png';
import { Target, Users, Settings, Briefcase } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: Target, title: "Ideating in Law", summary: "Assertively innovate granular experiences products after leading-edge and mental capital." },
    { icon: Users, title: "The Right People", summary: "Competently parallel task fully researched data and enterprise process improvements." },
    { icon: Settings, title: "Business Open", summary: "Efficiently innovate open-source infrastructures via inexpensive expertise for work." },
    { icon: Briefcase, title: "Justice Served", summary: "Synergistically deliver performance-based methods of empowerment whereas distributed expertise." },
  ];

  return (
    <section id="about" className="py-32 bg-brand-offwhite relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/[0.03] -z-10"></div>
      
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="animate-fade-up">
              <span className="section-subtitle">Your Business is Safe with Benke</span>
              <h2 className="text-5xl lg:text-7xl font-serif font-black text-brand-navy uppercase tracking-tight leading-[0.9] mt-6 mb-12">
                Committed To<br />
                <span className="text-brand-gold italic">Your Business</span>
              </h2>
              <p className="text-sm text-gray-500 max-w-lg mb-16 leading-relaxed font-sans uppercase tracking-[0.05em] font-medium">
                We're experienced professionals who can handle a broad range of complex legal issues for businesses, governmental entities, organizations, and individuals at the local, regional, and national levels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-6 group animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.1}s` }}>
                  <div className="w-16 h-16 bg-white border border-gray-100 flex items-center justify-center rounded-2xl group-hover:bg-brand-gold transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:shadow-brand-gold/20 shrink-0">
                    <item.icon className="w-6 h-6 text-brand-gold group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-brand-navy mb-2">{item.title}</h3>
                    <p className="text-[12px] text-gray-400 leading-relaxed font-medium uppercase tracking-tight">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group animate-fade-up delay-200">
             <div className="absolute -inset-8 border border-brand-gold/20 rounded-full z-0 pointer-events-none"></div>
             <div className="relative z-10 rounded-[3rem] overflow-hidden border-[1px] border-white shadow-2xl saturate-[0.8] contrast-[1.1]">
                <img 
                  src={portrait} 
                  alt="Corporate Profile" 
                  className="w-full h-auto transform group-hover:scale-110 transition-transform duration-[3s] grayscale-[0.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-12">
                   <h3 className="text-white text-3xl font-serif font-black uppercase tracking-tight mb-2 transform translateY(20px) group-hover:translateY(0) transition-transform delay-100">Yogesh Benke</h3>
                   <p className="text-brand-gold text-xs font-bold uppercase tracking-widest tracking-widest transform translateY(20px) group-hover:translateY(0) transition-transform delay-200 uppercase tracking-widest">Managing Partner</p>
                </div>
             </div>
             
             {/* Stats Box Overlay */}
             <div className="absolute -left-12 bottom-12 bg-brand-navy p-10 shadow-2xl z-20 hidden xl:block border border-white/5 animate-fade-up delay-300">
                 <h4 className="text-white text-sm font-black uppercase tracking-widest mb-4">Total Experience</h4>
                 <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-serif font-black text-brand-gold">15+</span>
                    <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Years of<br />Excellence</span>
                 </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
