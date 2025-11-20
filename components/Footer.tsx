import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-white pt-24 pb-12 rounded-t-[60px] -mt-20 relative z-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 lg:mb-24 border-b border-brand-800 pb-12 lg:pb-16">
             <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6">
                    Innovons <br/>
                    <span className="text-brand-400">Ensemble.</span>
                </h2>
             </div>
             <div className="flex flex-col justify-center items-start lg:items-end">
                <Link to="/contact" className="inline-flex items-center gap-3 sm:gap-4 text-lg sm:text-xl md:text-2xl font-bold hover:text-brand-400 transition-colors group">
                   Démarrer un projet
                   <span className="bg-brand-800 p-2 sm:p-3 rounded-full group-hover:bg-brand-400 group-hover:text-white transition-colors">
                       <ArrowRight size={20} className="sm:w-6 sm:h-6" />
                   </span>
                </Link>
             </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1">
             <Link to="/" className="block mb-8">
                <div className="font-display font-black text-2xl md:text-3xl tracking-tighter text-white">
                  <span>Kabran Studio</span>
                  <span className="block text-sm md:text-base font-normal text-brand-400">Communication</span>
                </div>
             </Link>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-12 h-12 bg-brand-800 rounded-full flex items-center justify-center hover:bg-brand-500 transition-colors text-white border border-brand-700">
                    <Icon size={20} />
                 </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-brand-400">Services</h4>
            <ul className="space-y-4 text-sm text-brand-200">
              <li><Link to="/branding" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Branding</Link></li>
              <li><Link to="/web" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Web Development</Link></li>
              <li><Link to="/marketing" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Marketing Digital</Link></li>
              <li><Link to="/production" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Production Vidéo</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
             <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-brand-400">Agence</h4>
             <ul className="space-y-4 text-sm text-brand-200">
               <li><Link to="/about" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> À Propos</Link></li>
               <li><Link to="/portfolio" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Portfolio</Link></li>
               <li><Link to="/contact" className="hover:text-white transition flex items-center gap-2"><span className="w-1 h-1 bg-brand-500 rounded-full"></span> Contact</Link></li>
             </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-brand-400">Contact</h4>
            <ul className="space-y-6 text-sm text-brand-200">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-brand-500 mt-1 min-w-[20px]" />
                <span className="leading-relaxed">Abidjan, Côte d'Ivoire<br/>Plateau Doc (Coworking)</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-brand-500 min-w-[20px]" />
                <a href="tel:+2250700000000" className="hover:text-white text-lg font-bold">+225 07 00 00 00 00</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-brand-500 min-w-[20px]" />
                <a href="mailto:hello@kabranstudio.com" className="hover:text-white">hello@kabranstudio.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-400 font-medium uppercase tracking-wider gap-4">
          <p>&copy; {new Date().getFullYear()} Kabran Studio Communication. Tous droits réservés.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link to="/legal" className="hover:text-white">Mentions Légales</Link>
            <Link to="/privacy" className="hover:text-white">Politique de Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;