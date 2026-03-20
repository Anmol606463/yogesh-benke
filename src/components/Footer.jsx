import React from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-20 items-start">
          <div className="space-y-8">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-serif font-black text-brand-gold">Y.</span>
              <span className="text-2xl font-serif font-medium uppercase tracking-[0.2em]">Benke</span>
            </div>
            <p className="text-[11px] text-white/50 leading-loose uppercase tracking-widest font-medium">
              We view our role as far more than just that of a legal advisor — we are an extension of our clients' business, whether the matter is business-related or of a personal nature.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-brand-gold transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-10">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] pb-4 border-b border-brand-gold/30 inline-block pr-12">Quick Links</h3>
            <ul className="space-y-5 text-[11px] font-bold uppercase tracking-widest text-white/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Our Practice Area</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Request a Quote</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="space-y-10 lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] pb-4 border-b border-brand-gold/30 inline-block pr-12">Contact Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
               <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all">
                     <MapPin className="w-5 h-5 text-brand-gold group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-white/40">Office Address</h4>
                    <p className="text-[11px] font-bold uppercase tracking-widest leading-relaxed text-white/80 transition-colors">Pune, Maharashtra, India - 411001</p>
                  </div>
               </div>
               <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all">
                     <Phone className="w-5 h-5 text-brand-gold group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-white/40">Give us a Call</h4>
                    <p className="text-[11px] font-bold uppercase tracking-widest leading-relaxed text-white/80 transition-colors">+91 91234 56789</p>
                  </div>
               </div>
               <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all">
                     <Mail className="w-5 h-5 text-brand-gold group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-white/40">Email Address</h4>
                    <p className="text-[11px] font-bold uppercase tracking-widest leading-relaxed text-white/80 transition-colors">contact@yogeshbenke.com</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
          <p>© 2024 Yogesh Benke. All Rights Reserved.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
