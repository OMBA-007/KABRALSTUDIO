import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, PenTool, Layout, BarChart2, Share2, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Déclaration globale pour Swiper
declare global {
  interface Window {
    Swiper: any;
  }
}

const Home: React.FC = () => {
  const { t } = useTranslation();
  const swiperRef = useRef<HTMLDivElement>(null);
  const swiperInstance = useRef<any>(null);

  const testimonials = [
    {
      quote: "Un partenaire de confiance : Kabran Studio conjugue réactivité, créativité et professionnalisme. De la gestion de nos réseaux sociaux à la conception de notre site internet, leur engagement dépasse la simple prestation.",
      name: "M. Mohammed",
      role: "PDG Foughal Bus",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Excellente collaboration ! L'équipe a su comprendre nos besoins et créer une identité visuelle qui nous représente parfaitement. Leur approche professionnelle et leur écoute font toute la différence.",
      name: "Mme. Aissata",
      role: "Directrice Marketing, Coffeco",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Kabran Studio a transformé notre présence digitale. Nos ventes en ligne ont augmenté de 40% grâce à leur stratégie marketing et leur site e-commerce performant. Je recommande vivement !",
      name: "M. Kouassi",
      role: "Fondateur, IMBT",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Service impeccable et résultats au rendez-vous. Leur équipe est toujours disponible et réactive. Nous avons renouvelé notre confiance pour plusieurs projets.",
      name: "Mme. Fatou",
      role: "CEO, TechStart CI",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Une agence qui comprend vraiment les enjeux du marché ivoirien. Leur créativité et leur expertise en marketing digital nous ont permis d'atteindre nos objectifs rapidement.",
      name: "M. Yves",
      role: "Directeur Commercial",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Professionnalisme et qualité au rendez-vous. Kabran Studio a su créer une campagne publicitaire qui a boosté notre notoriété. Un partenaire de choix pour notre croissance.",
      name: "Mme. Sarah",
      role: "Responsable Communication",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Leur expertise en production vidéo est remarquable. Notre dernière campagne a généré un engagement exceptionnel sur les réseaux sociaux. Merci pour votre créativité !",
      name: "M. Jean-Paul",
      role: "Directeur Marketing Digital",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Kabran Studio a su transformer notre image de marque. Leur travail sur notre identité visuelle nous a permis de nous démarquer de la concurrence. Résultats impressionnants !",
      name: "Mme. Aminata",
      role: "Fondatrice, Fashion Brand",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Une équipe à l'écoute et très professionnelle. Leur stratégie SEO nous a permis d'augmenter notre visibilité en ligne de manière significative. Excellent travail !",
      name: "M. Koffi",
      role: "CEO, E-commerce Platform",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Nous travaillons avec Kabran Studio depuis plus de 2 ans. Leur accompagnement continu et leur réactivité font d'eux un partenaire indispensable pour notre développement.",
      name: "Mme. Marie-Claire",
      role: "Directrice Générale",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  useEffect(() => {
    const initSwiper = () => {
      if (window.Swiper && swiperRef.current && !swiperInstance.current) {
        swiperInstance.current = new window.Swiper(swiperRef.current, {
          slidesPerView: 1,
          spaceBetween: 30,
          loop: true,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
          },
          breakpoints: {
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          },
          effect: 'slide',
          speed: 800,
        });
      }
    };

    // Si Swiper est déjà chargé
    if (window.Swiper) {
      initSwiper();
    } else {
      // Attendre que Swiper se charge depuis le CDN
      const checkSwiper = setInterval(() => {
        if (window.Swiper) {
          clearInterval(checkSwiper);
          initSwiper();
        }
      }, 100);

      // Nettoyer après 10 secondes si Swiper ne se charge pas
      setTimeout(() => clearInterval(checkSwiper), 10000);
    }

    return () => {
      if (swiperInstance.current) {
        swiperInstance.current.destroy(true, true);
        swiperInstance.current = null;
      }
    };
  }, []);

  return (
    <div className="overflow-hidden font-sans text-brand-900 dark:text-white bg-brand-50 dark:bg-brand-900 transition-colors duration-500">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-300/30 dark:bg-brand-600/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-accent-400/20 dark:bg-accent-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
          <div className="space-y-2 md:space-y-4 mb-12">
             <h1 className="text-[13vw] md:text-[8.5vw] font-black tracking-tighter leading-[0.85] text-brand-700 dark:text-white animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
               {t('home.title1')}
             </h1>
             <h1 className="text-[13vw] md:text-[8.5vw] font-black tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-brand-500 animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
               {t('home.title2')}
             </h1>
             <h1 className="text-[13vw] md:text-[8.5vw] font-black tracking-tighter leading-[0.85] text-brand-700 dark:text-white animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
               {t('home.title3')}
             </h1>
          </div>
          
          <p className="text-lg md:text-xl text-brand-600 dark:text-brand-200 max-w-2xl mx-auto font-medium animate-fade-in-up opacity-0 tracking-wide" style={{ animationDelay: '0.7s' }}>
             {t('home.subtitle')}
          </p>
        </div>
      </section>

      {/* 2. MARQUEE SECTION */}
      <div className="py-16 bg-white dark:bg-black/20 border-y border-brand-100 dark:border-brand-800 overflow-hidden relative z-20">
         <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center shrink-0">
                   <span className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500 px-8">{t('home.marquee1')}</span>
                   <span className="text-5xl md:text-7xl font-black text-brand-900 dark:text-white px-8">{t('home.marquee2')}</span>
                </div>
            ))}
         </div>
      </div>

      {/* 3. OUR EXPERTISE */}
      <section className="py-32 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
              <div>
                 <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-brand-700 dark:text-white mb-8 leading-tight">
                    {t('home.expertise')} <br/> <span className="text-accent-500">{t('home.expertiseSub')}</span>
                 </h2>
                 <p className="text-lg text-brand-600 dark:text-brand-200 leading-relaxed max-w-xl">
                   {t('home.expertiseDesc')}
                 </p>
              </div>
              <div className="flex justify-start lg:justify-end">
                 <Link to="/services" className="group inline-flex items-center gap-4 px-8 py-5 bg-white dark:bg-brand-800 rounded-full shadow-xl hover:shadow-2xl transition-all text-brand-700 dark:text-white font-bold uppercase tracking-widest text-sm">
                    {t('home.seeServices')}
                    <span className="bg-brand-500 text-white rounded-full p-2 transition-transform group-hover:rotate-45">
                       <ArrowRight size={16} />
                    </span>
                 </Link>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                 { title: "Conseil & Stratégie", desc: "Accompagnement sur mesure pour votre croissance.", icon: <Monitor size={40} /> },
                 { title: "Branding", desc: "Identité visuelle forte et mémorable.", icon: <PenTool size={40} /> },
                 { title: "Développement Web", desc: "Sites vitrines et E-commerce performants.", icon: <Layout size={40} /> },
                 { title: "Marketing Digital", desc: "Campagnes publicitaires ciblées (Ads, SEO).", icon: <BarChart2 size={40} /> },
                 { title: "Conception Pub", desc: "Création graphique pour tous supports.", icon: <Share2 size={40} /> },
                 { title: "Production Vidéo", desc: "Motion design et montage vidéo pro.", icon: <Video size={40} /> }
              ].map((item, i) => (
                 <div key={i} className="bg-white dark:bg-brand-800 p-10 rounded-[40px] shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 border border-transparent hover:border-brand-400/30 flex flex-col items-start h-full">
                    <div className="mb-8 bg-brand-50 dark:bg-brand-700 text-brand-500 dark:text-accent-400 w-20 h-20 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-500">
                        {item.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-brand-700 dark:text-white mb-4 group-hover:text-brand-500 transition-colors">{item.title}</h3>
                    <p className="text-brand-500 dark:text-brand-300 text-sm leading-relaxed mb-6 flex-grow">{item.desc}</p>
                    <div className="w-10 h-10 rounded-full bg-brand-50 dark:bg-brand-900 flex items-center justify-center text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <ArrowRight size={18} />
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* 4. PORTFOLIO PREVIEW */}
      <section className="py-32 bg-white dark:bg-brand-800 rounded-t-[60px] md:rounded-t-[120px] relative overflow-hidden">
         <div className="max-w-[1400px] mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
               <div>
                  <h2 className="text-brand-400 font-bold tracking-[0.2em] uppercase text-sm mb-4">{t('home.portfolio')}</h2>
                  <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-brand-700 dark:text-white">{t('home.realisations')}</h3>
               </div>
               <Link to="/portfolio" className="text-brand-700 dark:text-white font-bold flex items-center gap-2 border-b-2 border-brand-500 pb-1 hover:text-brand-500 transition-colors mt-8 md:mt-0 uppercase tracking-widest text-sm">
                  {t('home.seePortfolio')} <ArrowRight size={18} />
               </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
               {[
                  { title: "Foughal Bus", cat: "Branding & Web", img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
                  { title: "IMBT", cat: "Site Web", img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
                  { title: "Coffeco", cat: "Identité Visuelle", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" }
               ].map((project, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-[40px] aspect-[4/5] cursor-pointer shadow-xl">
                     <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                        <span className="text-accent-400 font-bold text-xs uppercase tracking-widest mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.cat}</span>
                        <h4 className="text-4xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.title}</h4>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-32 bg-brand-50 dark:bg-brand-900 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-700 dark:text-white mb-12 md:mb-20 text-center uppercase tracking-widest px-4">{t('home.testimonials')}</h2>
            
            <div className="swiper-container" ref={swiperRef}>
              <div className="swiper-wrapper">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="swiper-slide">
                    <div className="bg-white dark:bg-brand-800 p-8 rounded-[30px] shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative group">
                      <div className="absolute -top-6 left-8 bg-brand-500 text-white w-12 h-12 flex items-center justify-center rounded-full text-2xl font-serif shadow-lg z-10">"</div>
                      <p className="text-base text-brand-600 dark:text-brand-200 italic leading-relaxed mb-6 mt-4 font-light flex-grow">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-brand-700">
                        <div className="w-14 h-14 bg-gray-300 rounded-full overflow-hidden flex-shrink-0">
                          <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-700 dark:text-white text-lg">{testimonial.name}</h4>
                          <span className="text-accent-400 text-xs font-bold uppercase tracking-widest">{testimonial.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="swiper-pagination mt-12"></div>
            </div>
         </div>
         
         <style>{`
           .swiper-container {
             padding-bottom: 60px;
             overflow: visible;
           }
           .swiper-wrapper {
             align-items: stretch;
           }
           .swiper-slide {
             height: auto;
             display: flex;
           }
           .swiper-pagination {
             position: relative;
             bottom: 0;
             margin-top: 3rem;
             text-align: center;
           }
           .swiper-pagination-bullet {
             width: 12px;
             height: 12px;
             background: #8CA2EB;
             opacity: 0.4;
             transition: all 0.3s ease;
             margin: 0 6px;
             cursor: pointer;
           }
           .swiper-pagination-bullet:hover {
             opacity: 0.7;
             transform: scale(1.2);
           }
           .swiper-pagination-bullet-active {
             background: #9000FF;
             opacity: 1;
             width: 32px;
             border-radius: 6px;
             transform: scale(1);
           }
           .dark .swiper-pagination-bullet {
             background: #623DB2;
             opacity: 0.4;
           }
           .dark .swiper-pagination-bullet-active {
             background: #9000FF;
             opacity: 1;
           }
           .swiper-slide {
             transition: transform 0.3s ease;
           }
         `}</style>
      </section>

      {/* 6. CTA */}
      <section className="py-40 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-brand-700 to-brand-900"></div>
         
         <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-10 leading-[0.9] tracking-tighter">
               {t('home.ctaTitle')} <br/> 
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-brand-300">{t('home.ctaTitle2')}</span>
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-brand-100 mb-12 md:mb-16 max-w-3xl mx-auto font-light px-4">
               {t('home.ctaDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
               <Link to="/contact" className="px-8 sm:px-12 py-4 sm:py-6 bg-white text-brand-900 font-bold rounded-full text-base sm:text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)] uppercase tracking-widest text-center">
                  {t('home.startProject')}
               </Link>
               <Link to="/appointment" className="px-8 sm:px-12 py-4 sm:py-6 bg-transparent border-2 border-white text-white font-bold rounded-full text-base sm:text-lg hover:bg-white hover:text-brand-900 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] uppercase tracking-widest text-center">
                  {t('home.bookAppointment')}
               </Link>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;