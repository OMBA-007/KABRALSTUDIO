import React from 'react';
import { BlogPost } from '../types';
import AiAssistant from '../components/AiAssistant';

const Blog: React.FC = () => {
  const posts: BlogPost[] = [
    {
      id: '1',
      title: 'How to grow your business with social media in 2024',
      excerpt: 'Social media is no longer optional. Discover the key strategies to turn followers into paying customers using organic content.',
      date: 'Oct 12, 2024',
      category: 'Strategy'
    },
    {
      id: '2',
      title: 'Why outsource your communication?',
      excerpt: 'Focus on your core business while experts handle your image. Here are the top 5 benefits of hiring an agency.',
      date: 'Sep 28, 2024',
      category: 'Business'
    },
    {
      id: '3',
      title: 'How to choose your marketing package?',
      excerpt: 'Starter vs Enterprise? We break down how to analyze your needs and budget to pick the right tier.',
      date: 'Sep 15, 2024',
      category: 'Guides'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="bg-slate-900 dark:bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Marketing Tips & Tools</h1>
          <p className="text-lg sm:text-xl text-gray-300 px-4">Insights to help you navigate the digital landscape.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* AI Tool Integration */}
        <div className="mb-20">
          <AiAssistant />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 border-l-4 border-brand-500 pl-4">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map(post => (
            <article key={post.id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition duration-300">
              <div className="h-48 bg-gray-200 dark:bg-slate-700 overflow-hidden">
                 <img src={`https://picsum.photos/600/400?random=${post.id}`} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3 text-sm text-gray-500 dark:text-gray-400">
                  <span className="text-brand-600 dark:text-brand-400 font-semibold">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">{post.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">{post.excerpt}</p>
                <button className="text-brand-600 dark:text-brand-400 font-medium hover:text-brand-800 dark:hover:text-brand-300 text-sm">Read More &rarr;</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;