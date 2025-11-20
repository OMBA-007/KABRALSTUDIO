import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PricingTier } from '../types';

const Packages: React.FC = () => {
  const { t } = useTranslation();
  const tiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      price: '150,000',
      features: [
        'Digital Audit',
        '2 Social Networks Management',
        '8 Posts per Month',
        'Basic Reporting',
        'Email Support'
      ],
      cta: 'Start Now'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'Ideal for growing businesses',
      price: '350,000',
      features: [
        'Management of 4 Social Networks',
        'Complete Community Management',
        'Advertising Campaigns',
        'Advanced Reporting',
        'Priority Support',
        'Monthly Strategy Session'
      ],
      isPopular: true,
      cta: 'Start Now'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Comprehensive solution for large organizations',
      price: '600,000',
      features: [
        'Complete Digital Strategy',
        'Advanced Content Creation',
        'Optimized Advertising',
        'Press Relations',
        'Dedicated Account Manager',
        'Weekly Strategy Sessions',
        'Custom Analytics Dashboard'
      ],
      cta: 'Start Now'
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-950 pt-20 min-h-screen transition-colors duration-300">
      <div className="bg-brand-50 dark:bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-900 dark:text-white mb-4">Forfaits et tarifs</h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Choisissez le forfait idéal pour vos besoins d'entreprise
          </p>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
            Des solutions adaptées à chaque étape de votre croissance. Tous nos forfaits incluent un accompagnement personnalisé et des résultats mesurables pour propulser votre présence digitale.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 -mt-10">
        {/* Section d'information */}
        <div className="mb-16 text-center">
          <div className="bg-white dark:bg-brand-800 rounded-2xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 dark:text-white mb-6">
              {t('packages.why')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-500/10 dark:bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-brand-500" />
                </div>
                <h3 className="font-bold text-brand-900 dark:text-white mb-2">{t('packages.transparency')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.transparencyDesc')}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-500/10 dark:bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-brand-500" />
                </div>
                <h3 className="font-bold text-brand-900 dark:text-white mb-2">{t('packages.results')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.resultsDesc')}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-500/10 dark:bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-brand-500" />
                </div>
                <h3 className="font-bold text-brand-900 dark:text-white mb-2">{t('packages.flexibility')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.flexibilityDesc')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div 
              key={tier.id} 
              className={`bg-white dark:bg-slate-800 rounded-2xl overflow-hidden flex flex-col relative transition-all duration-300 ${
                tier.isPopular 
                  ? 'shadow-2xl md:scale-105 ring-2 ring-brand-500 z-10' 
                  : 'shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl'
              }`}
            >
              {tier.isPopular && (
                <div className="bg-brand-500 text-white text-center py-2 text-xs font-bold tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-brand-900 dark:text-white mb-2">{tier.name}</h3>
                {tier.description && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{tier.description}</p>
                )}
                <div className="flex items-baseline mb-8 pb-6 border-b border-gray-200 dark:border-slate-700">
                  <span className="text-4xl font-extrabold text-brand-900 dark:text-white">{tier.price}</span>
                  <span className="ml-2 text-gray-500 dark:text-gray-400">XOF/month</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact?devis=true"
                  className={`block w-full py-4 rounded-lg text-center font-bold transition-colors ${
                    tier.isPopular 
                      ? 'bg-brand-500 text-white hover:bg-brand-600' 
                      : 'bg-gray-100 dark:bg-slate-700 text-brand-900 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Section FAQ ou Informations supplémentaires */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-brand-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-4">{t('packages.faq')}</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-brand-900 dark:text-white mb-2">{t('packages.faq1')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.faq1Answer')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-brand-900 dark:text-white mb-2">{t('packages.faq2')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.faq2Answer')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-brand-900 dark:text-white mb-2">{t('packages.faq3')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t('packages.faq3Answer')}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-brand-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-4">{t('packages.included')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included1')}</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included2')}</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included3')}</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included4')}</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included5')}</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('packages.included6')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-brand-900 dark:bg-black rounded-2xl p-8 md:p-16 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{t('packages.custom')}</h2>
          <p className="text-brand-100 mb-8 max-w-2xl mx-auto">
            {t('packages.customDesc')}
          </p>
          <Link to="/contact?devis=true" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-brand-900 font-bold rounded-full hover:bg-brand-50 transition-colors">
            {t('packages.customCta')} <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Packages;