import React from 'react';
import { Phone, Clock, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-brand-navy text-white/70 py-2.5 border-b border-white/10 hidden md:block">
        <div className="container-custom flex justify-between items-center text-[11px] uppercase tracking-[0.15em] font-medium">
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-brand-gold" />
              Monday - Friday : 08AM - 06PM
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-brand-gold" />
              Office: Pune, Maharashtra, India
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-white/40">
            Visit our social pages
            <div className="flex gap-4 ml-4 text-white/70">
              <a href="#" className="hover:text-brand-gold transition-colors">Facebook</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Twitter</a>
              <a href="#" className="hover:text-brand-gold transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
        <div className="container-custom h-24 flex items-center justify-between">
          <div className="flex items-baseline gap-2 group cursor-pointer">
            <span className="text-4xl font-serif font-black text-brand-navy group-hover:text-brand-gold transition-colors">Y.</span>
            <span className="text-2xl font-serif font-medium text-brand-navy uppercase tracking-widest">Benke</span>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <a href="#home" className="nav-link text-brand-gold">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#news" className="nav-link">News Articles</a>
            <a href="#gallery" className="nav-link">Gallery</a>
            <a href="#contact" className="nav-link">Contact Us</a>
            
            <div className="ml-8">
              <button className="bg-brand-gold/10 text-brand-gold font-bold py-3.5 px-8 flex items-center gap-3 border border-brand-gold/20 hover:bg-brand-gold hover:text-white transition-all duration-300 uppercase tracking-widest text-[11px]">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                Give us a Call
              </button>
            </div>
          </div>

          <button className="lg:hidden text-brand-navy p-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
