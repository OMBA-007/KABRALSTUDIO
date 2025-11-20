import React from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Video, BarChart2, Layout, ArrowRight, Monitor, Share2 } from 'lucide-react';

const Services: React.FC = () => {
  const categories = [
    {
      title: "Conseil & Stratégie",
      icon: <Monitor size={40} />,
      description: "Nous analysons votre marché pour définir la meilleure approche digitale.",
      items: ["Audit Digital", "Stratégie Marketing", "Consulting", "Formation"],
    },
    {
      title: "Branding",
      icon: <PenTool size={40} />,
      description: "Création d'une identité visuelle forte qui marque les esprits.",
      items: ["Logo", "Charte Graphique", "Rebranding", "Supports Print"],
    },
    {
      title: "Développement Web",
      icon: <Layout size={40} />,
      description: "Des sites web modernes, rapides et optimisés pour la conversion.",
      items: ["Site Vitrine", "E-commerce", "Applications Web", "Maintenance"],
    },
    {
      title: "Marketing Digital",
      icon: <BarChart2 size={40} />,
      description: "Acquisition de trafic et fidélisation de votre audience.",
      items: ["SEO / SEA", "Social Ads", "Emailing", "Analytics"],
    },
    {
      title: "Conception Pub",
      icon: <Share2 size={40} />,
      description: "Des visuels percutants pour vos campagnes publicitaires.",
      items: ["Affiches", "Bannières", "Flyers", "Posts Réseaux Sociaux"],
    },
    {
      title: "Production Vidéo",
      icon: <Video size={40} />,
      description: "Storytelling vidéo pour engager votre communauté.",
      items: ["Spot Publicitaire", "Motion Design", "Shooting Photo", "Montage"],
    }
  ];

  return (
    <div className="bg-brand-50 dark:bg-brand-900 min-h-screen pt-24 transition-colors duration-500">
      {/* Header */}
      <div className="py-24 text-center px-6 relative">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-200/30 dark:bg-brand-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <h1 className="relative z-10 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-brand-900 dark:text-white mb-8 tracking-tighter">
          NOTRE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-brand-500">SAVOIR-FAIRE</span>
        </h1>
        <p className="relative z-10 text-xl text-brand-600 dark:text-brand-200 max-w-2xl mx-auto font-medium">
          Des solutions complètes pour propulser votre entreprise dans l'ère digitale.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-[1400px] mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <div key={index} className="bg-white dark:bg-brand-800 p-12 rounded-[40px] shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border border-transparent hover:border-brand-400/30 h-full flex flex-col">
              <div className="w-20 h-20 bg-brand-50 dark:bg-brand-700 text-brand-500 dark:text-accent-400 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                {cat.icon}
              </div>
              <h3 className="text-2xl font-bold text-brand-900 dark:text-white mb-4 group-hover:text-brand-500 transition-colors">{cat.title}</h3>
              <p className="text-brand-500 dark:text-brand-300 mb-8 leading-relaxed flex-grow">{cat.description}</p>
              
              <ul className="space-y-3 mb-10 pt-6 border-t border-brand-100 dark:border-brand-700/50">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center text-sm font-medium text-brand-600 dark:text-brand-200">
                    <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link to="/contact?devis=true" className="inline-flex items-center text-brand-700 dark:text-white font-bold text-xs uppercase tracking-widest hover:text-brand-500 dark:hover:text-accent-400 transition-colors">
                Demander un devis <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
