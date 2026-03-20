import React from 'react';
import profile from '../assets/profile-executive.png';

const Hero = () => {
  const slides = [
    {
      image: profile, // Portrait from reference style
      title: "Building a Better Future Together",
      subtitle: "Dedicated to social welfare and technological community development.",
      badge: "A Heritage of Results"
    },
    {
      image: profile, 
      title: "Voice of the People",
      subtitle: "Empowering every citizen through transparent leadership and active participation.",
      badge: "Committed to Growth"
    },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative bg-brand-navy min-h-[85vh] overflow-hidden flex items-center">
        {/* Abstract Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] animate-pulse"></div>
        <div className="absolute -right-20 -bottom-20 w-[600px] h-[600px] bg-brand-gold/10 blur-[150px] rounded-full"></div>

        <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-16 items-center pt-24 pb-48">
          <div className="animate-fade-up">
            <span className="section-subtitle">{slides[0].badge}</span>
            <h1 className="text-white text-5xl md:text-8xl font-black uppercase tracking-tight leading-[0.9] mt-6 mb-12">
              Building a Better<br />
              <span className="text-brand-gold italic">Future</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl font-medium max-w-sm font-sans mb-12 uppercase tracking-widest leading-relaxed">
              {slides[0].subtitle}
            </p>
            <div className="flex flex-wrap gap-5 mt-8">
              <button className="btn-gold px-12 py-4.5 font-black text-sm shadow-xl shadow-brand-gold/10">Read More</button>
              <button className="btn-navy border border-white/20 bg-transparent px-12 py-4.5 font-black text-sm hover:bg-white hover:text-brand-navy transition-all">Support Us</button>
            </div>
          </div>
          
          <div className="relative hidden lg:block animate-fade-up delay-100">
             <div className="absolute -inset-10 border border-brand-gold/10 rounded-full animate-spin-slow"></div>
             <div className="relative z-10 p-6 bg-brand-gold/5 border border-white/5 rounded-[3rem] backdrop-blur-md overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                  src={profile} 
                  alt="Yogesh Benke Portrait" 
                  className="w-full h-auto rounded-[2.5rem] relative z-0 transform group-hover:scale-105 transition-transform duration-1000 grayscale-[0.3]"
                />
             </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
