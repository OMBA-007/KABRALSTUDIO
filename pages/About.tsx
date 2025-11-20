import React from 'react';
import { Target, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 pt-20 transition-colors duration-300">
      {/* Hero */}
      <div className="bg-brand-900 dark:bg-black text-white py-32 relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" className="w-full h-full object-cover" />
         </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">About Kabran Studio</h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            A passionate team of creatives and strategists dedicated to your digital success.
          </p>
        </div>
      </div>

      {/* Story & Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-brand-500 font-bold uppercase tracking-widest text-sm mb-4">Our Story</h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-brand-900 dark:text-white mb-6">From passion to profession.</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Kabran Studio was born from a simple observation: many businesses in West Africa struggle to find a communication partner that is both high-quality and affordable.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Founded by two digital enthusiasts, our agency operates on a "Lean Business" model. We eliminate unnecessary overhead to focus our resources where it matters most: your results. We believe in agile communication that adapts to market trends instantly.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-2xl shadow-lg mt-8" />
             <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-2xl shadow-lg" />
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-gray-50 dark:bg-slate-900 rounded-2xl transition-colors duration-300">
            <Target size={40} className="text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2 text-brand-900 dark:text-white">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400">To democratize access to professional digital communication for African SMEs and startups.</p>
          </div>
          <div className="p-8 bg-gray-50 dark:bg-slate-900 rounded-2xl transition-colors duration-300">
            <Users size={40} className="text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2 text-brand-900 dark:text-white">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400">To become the leading agile communication hub in the region within the next 2 years.</p>
          </div>
          <div className="p-8 bg-gray-50 dark:bg-slate-900 rounded-2xl transition-colors duration-300">
            <Award size={40} className="text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2 text-brand-900 dark:text-white">Quality First</h3>
            <p className="text-gray-600 dark:text-gray-400">We don't just make things look good; we make sure they perform and convert.</p>
          </div>
        </div>
      </div>

      {/* Team Placeholder */}
      <div className="bg-brand-900 dark:bg-slate-900 text-white py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl font-bold mb-12">Meet the Leadership</h2>
           <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 items-center">
              <div className="text-center">
                 <div className="w-40 h-40 bg-gray-700 rounded-full mb-4 mx-auto overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Founder" className="w-full h-full object-cover" />
                 </div>
                 <h4 className="font-bold text-xl">Jean Kabran</h4>
                 <p className="text-brand-400">Co-Founder & Strategist</p>
              </div>
              <div className="text-center">
                 <div className="w-40 h-40 bg-gray-700 rounded-full mb-4 mx-auto overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Founder" className="w-full h-full object-cover" />
                 </div>
                 <h4 className="font-bold text-xl">Sarah Kouamé</h4>
                 <p className="text-brand-400">Creative Director</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;