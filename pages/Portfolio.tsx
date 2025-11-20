import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<string>('Tous');

  const projects: PortfolioItem[] = [
    { id: '1', title: 'Urban Coffee', category: 'Social Media', imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: '2', title: 'TechFlow', category: 'Branding', imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: '3', title: 'EcoLodge', category: 'Video', imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: '4', title: 'Fashion Week', category: 'Social Media', imageUrl: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: '5', title: 'LexCorp', category: 'Web', imageUrl: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: '6', title: 'Summer Vibes', category: 'Branding', imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  ];

  const categories = ['Tous', 'Social Media', 'Branding', 'Video', 'Web'];

  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-brand-900 transition-colors duration-500 pt-24">
      {/* Header */}
      <div className="py-24 px-6 lg:px-12 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-200/20 dark:bg-brand-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-brand-900 dark:text-white mb-8 tracking-tighter">
            NOS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-brand-500">PROJETS</span>
          </h1>
          <p className="text-brand-600 dark:text-brand-200 text-xl max-w-2xl mx-auto mb-16 font-medium">
            Découvrez comment nous avons aidé nos clients à transformer leur vision en réalité digitale.
          </p>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-brand-500 text-white shadow-xl scale-105' 
                    : 'bg-white dark:bg-brand-800 text-brand-500 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-[1600px] mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="group relative aspect-[4/5] overflow-hidden rounded-[40px] cursor-pointer bg-white dark:bg-brand-800 shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-accent-400 text-xs font-bold uppercase tracking-widest mb-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {project.title}
                </h3>
                <div className="w-14 h-14 rounded-full bg-white text-brand-900 flex items-center justify-center translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-150 hover:scale-110">
                   <ArrowUpRight size={28} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;