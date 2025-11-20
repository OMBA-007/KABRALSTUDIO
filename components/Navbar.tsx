import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isPackagesOpen, setIsPackagesOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();
  const aboutMenuRef = useRef<HTMLDivElement>(null);
  const packagesMenuRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const links = [
    { name: t('nav.savoirFaire'), path: '/services', key: 'savoirFaire' },
    { name: t('nav.contact'), path: '/contact', key: 'contact' },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangOpen(false);
  };

  // Fermer les menus déroulants si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (aboutMenuRef.current && !aboutMenuRef.current.contains(event.target as Node)) {
        setIsAboutOpen(false);
      }
      if (packagesMenuRef.current && !packagesMenuRef.current.contains(event.target as Node)) {
        setIsPackagesOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };

    if (isAboutOpen || isPackagesOpen || isLangOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAboutOpen, isPackagesOpen, isLangOpen]);

  // Logic for header style
  const isHomePage = location.pathname === '/';
  
  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'glass shadow-lg py-4' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2 z-50">
            <div className="font-display font-black text-xl md:text-2xl tracking-tighter text-brand-700 dark:text-white">
              <span>Kabran Studio</span>
              <span className="block text-xs md:text-sm font-normal text-brand-500 dark:text-brand-400">Communication</span>
            </div>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {/* Notre savoir-faire */}
              <Link
                to="/services"
                className="text-[13px] font-bold uppercase tracking-widest text-brand-700 dark:text-brand-100 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
              >
                {t('nav.savoirFaire')}
              </Link>
              
              {/* Menu déroulant À propos de */}
              <div className="relative" ref={aboutMenuRef}>
                <button
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="text-[13px] font-bold uppercase tracking-widest text-brand-700 dark:text-brand-100 hover:text-brand-500 dark:hover:text-accent-500 transition-colors flex items-center gap-1"
                >
                  {t('nav.about')}
                  <ChevronDown size={14} className={`transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isAboutOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-brand-800 rounded-lg shadow-xl border border-gray-100 dark:border-brand-700 py-2 z-50">
                    <Link
                      to="/about"
                      onClick={() => setIsAboutOpen(false)}
                      className="block px-4 py-2 text-sm text-brand-700 dark:text-brand-100 hover:bg-brand-50 dark:hover:bg-brand-700 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
                    >
                      {t('nav.aboutSub')}
                    </Link>
                    <Link
                      to="/portfolio"
                      onClick={() => setIsAboutOpen(false)}
                      className="block px-4 py-2 text-sm text-brand-700 dark:text-brand-100 hover:bg-brand-50 dark:hover:bg-brand-700 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
                    >
                      {t('nav.realisations')}
                    </Link>
                  </div>
                )}
              </div>
              
              {/* Menu déroulant Forfaits et tarifs */}
              <div className="relative" ref={packagesMenuRef}>
                <button
                  onClick={() => setIsPackagesOpen(!isPackagesOpen)}
                  className="text-[13px] font-bold uppercase tracking-widest text-brand-700 dark:text-brand-100 hover:text-brand-500 dark:hover:text-accent-500 transition-colors flex items-center gap-1"
                >
                  {t('nav.packages')}
                  <ChevronDown size={14} className={`transition-transform ${isPackagesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isPackagesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-brand-800 rounded-lg shadow-xl border border-gray-100 dark:border-brand-700 py-2 z-50">
                    <Link
                      to="/packages"
                      onClick={() => setIsPackagesOpen(false)}
                      className="block px-4 py-2 text-sm text-brand-700 dark:text-brand-100 hover:bg-brand-50 dark:hover:bg-brand-700 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
                    >
                      {t('nav.packages')}
                    </Link>
                    <Link
                      to="/appointment"
                      onClick={() => setIsPackagesOpen(false)}
                      className="block px-4 py-2 text-sm text-brand-700 dark:text-brand-100 hover:bg-brand-50 dark:hover:bg-brand-700 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
                    >
                      {t('nav.appointment')}
                    </Link>
                  </div>
                )}
              </div>
              
              {/* Autres liens */}
              {links.filter(link => link.path !== '/services').map((link) => (
                <Link
                  key={link.key}
                  to={link.path}
                  className="text-[13px] font-bold uppercase tracking-widest text-brand-700 dark:text-brand-100 hover:text-brand-500 dark:hover:text-accent-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              {/* Sélecteur de langue */}
              <div className="relative" ref={langMenuRef}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="p-2 rounded-full transition-all duration-300 bg-brand-50 dark:bg-brand-800 text-brand-900 dark:text-white hover:scale-110 flex items-center gap-1"
                  title={t('common.language')}
                >
                  <Globe size={18} />
                  <span className="text-xs font-bold uppercase">{i18n.language}</span>
                </button>
                
                {isLangOpen && (
                  <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-brand-800 rounded-lg shadow-xl border border-gray-100 dark:border-brand-700 py-2 z-50">
                    <button
                      onClick={() => changeLanguage('fr')}
                      className={`w-full px-4 py-2 text-sm text-left hover:bg-brand-50 dark:hover:bg-brand-700 transition-colors flex items-center justify-between ${
                        i18n.language === 'fr' ? 'text-brand-500 dark:text-accent-400 font-bold' : 'text-brand-700 dark:text-brand-100'
                      }`}
                    >
                      {t('common.french')}
                      {i18n.language === 'fr' && <span className="text-brand-500">✓</span>}
                    </button>
                    <button
                      onClick={() => changeLanguage('en')}
                      className={`w-full px-4 py-2 text-sm text-left hover:bg-brand-50 dark:hover:bg-brand-700 transition-colors flex items-center justify-between ${
                        i18n.language === 'en' ? 'text-brand-500 dark:text-accent-400 font-bold' : 'text-brand-700 dark:text-brand-100'
                      }`}
                    >
                      {t('common.english')}
                      {i18n.language === 'en' && <span className="text-brand-500">✓</span>}
                    </button>
                  </div>
                )}
              </div>

              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full transition-all duration-300 bg-brand-50 dark:bg-brand-800 text-brand-900 dark:text-white hover:scale-110"
              >
                 {isDark ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              <Link
                to="/contact?devis=true"
                className="px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all transform hover:-translate-y-1 shadow-lg bg-brand-400 text-white hover:bg-brand-500"
              >
                {t('nav.devis')}
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 lg:hidden z-50">
            {/* Sélecteur de langue mobile */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 rounded-full transition-all duration-300 bg-brand-50 dark:bg-brand-800 text-brand-900 dark:text-white flex items-center gap-1"
              >
                <Globe size={18} />
                <span className="text-xs font-bold uppercase">{i18n.language}</span>
              </button>
              
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-brand-800 rounded-lg shadow-xl border border-gray-100 dark:border-brand-700 py-2 z-50">
                  <button
                    onClick={() => changeLanguage('fr')}
                    className={`w-full px-4 py-2 text-sm text-left hover:bg-brand-50 dark:hover:bg-brand-700 transition-colors flex items-center justify-between ${
                      i18n.language === 'fr' ? 'text-brand-500 dark:text-accent-400 font-bold' : 'text-brand-700 dark:text-brand-100'
                    }`}
                  >
                    {t('common.french')}
                    {i18n.language === 'fr' && <span className="text-brand-500">✓</span>}
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full px-4 py-2 text-sm text-left hover:bg-brand-50 dark:hover:bg-brand-700 transition-colors flex items-center justify-between ${
                      i18n.language === 'en' ? 'text-brand-500 dark:text-accent-400 font-bold' : 'text-brand-700 dark:text-brand-100'
                    }`}
                  >
                    {t('common.english')}
                    {i18n.language === 'en' && <span className="text-brand-500">✓</span>}
                  </button>
                </div>
              )}
            </div>

             <button onClick={toggleTheme} className="text-brand-900 dark:text-white">
                {isDark ? <Moon size={20} /> : <Sun size={20} />}
             </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-900 dark:text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white/95 dark:bg-brand-900/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-6 transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Notre savoir-faire */}
        <Link
          to="/services"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-bold text-brand-900 dark:text-white uppercase tracking-tight hover:text-brand-500 transition-colors"
        >
          {t('nav.savoirFaire')}
        </Link>
        
        {/* Menu À propos de mobile */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => setIsAboutOpen(!isAboutOpen)}
            className="text-2xl font-bold text-brand-900 dark:text-white uppercase tracking-tight hover:text-brand-500 transition-colors flex items-center gap-2"
          >
            {t('nav.about')}
            <ChevronDown size={20} className={`transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isAboutOpen && (
            <div className="flex flex-col items-center gap-3">
              <Link
                to="/about"
                onClick={() => {
                  setIsOpen(false);
                  setIsAboutOpen(false);
                }}
                className="text-xl font-medium text-brand-600 dark:text-brand-300 hover:text-brand-500 transition-colors"
              >
                {t('nav.aboutSub')}
              </Link>
              <Link
                to="/portfolio"
                onClick={() => {
                  setIsOpen(false);
                  setIsAboutOpen(false);
                }}
                className="text-xl font-medium text-brand-600 dark:text-brand-300 hover:text-brand-500 transition-colors"
              >
                {t('nav.realisations')}
              </Link>
            </div>
          )}
        </div>
        
        {/* Menu Forfaits et tarifs mobile */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => setIsPackagesOpen(!isPackagesOpen)}
            className="text-2xl font-bold text-brand-900 dark:text-white uppercase tracking-tight hover:text-brand-500 transition-colors flex items-center gap-2"
          >
            {t('nav.packages')}
            <ChevronDown size={20} className={`transition-transform ${isPackagesOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isPackagesOpen && (
            <div className="flex flex-col items-center gap-3">
              <Link
                to="/packages"
                onClick={() => {
                  setIsOpen(false);
                  setIsPackagesOpen(false);
                }}
                className="text-xl font-medium text-brand-600 dark:text-brand-300 hover:text-brand-500 transition-colors"
              >
                {t('nav.packages')}
              </Link>
              <Link
                to="/appointment"
                onClick={() => {
                  setIsOpen(false);
                  setIsPackagesOpen(false);
                }}
                className="text-xl font-medium text-brand-600 dark:text-brand-300 hover:text-brand-500 transition-colors"
              >
                {t('nav.appointment')}
              </Link>
            </div>
          )}
        </div>
        
        {/* Autres liens dans l'ordre */}
        {links.filter(link => link.path !== '/services').map((link) => (
          <Link
            key={link.key}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold text-brand-900 dark:text-white uppercase tracking-tight hover:text-brand-500 transition-colors"
          >
            {link.name}
          </Link>
        ))}
        
        <Link
          to="/contact?devis=true"
          onClick={() => setIsOpen(false)}
          className="mt-4 px-10 py-4 bg-brand-500 text-white font-bold rounded-full shadow-xl hover:bg-brand-600 transition-colors"
        >
          {t('nav.devis')}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;