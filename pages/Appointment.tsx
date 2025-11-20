import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock } from 'lucide-react';

// Déclaration globale pour Calendly
declare global {
  interface Window {
    Calendly: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: {
          name?: string;
          email?: string;
        };
        utm?: {
          utmCampaign?: string;
          utmSource?: string;
          utmMedium?: string;
          utmContent?: string;
          utmTerm?: string;
        };
      }) => void;
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

const Appointment: React.FC = () => {
  const { t } = useTranslation();
  const calendlyRef = useRef<HTMLDivElement>(null);
  
  // URL Calendly - Configurez-la dans votre fichier .env.local
  // Format: https://calendly.com/votre-nom/votre-type-de-rdv
  const CALENDLY_URL = process.env.CALENDLY_URL || 'https://calendly.com/votre-nom/consultation';

  useEffect(() => {
    // Attendre que le script Calendly soit chargé
    const initCalendly = () => {
      if (window.Calendly && calendlyRef.current) {
        window.Calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: calendlyRef.current,
        });
      }
    };

    // Si Calendly est déjà chargé
    if (window.Calendly) {
      initCalendly();
    } else {
      // Sinon, attendre que le script se charge
      const checkCalendly = setInterval(() => {
        if (window.Calendly) {
          clearInterval(checkCalendly);
          initCalendly();
        }
      }, 100);

      // Nettoyer après 10 secondes si Calendly ne se charge pas
      setTimeout(() => clearInterval(checkCalendly), 10000);
    }

    return () => {
      // Nettoyage si nécessaire
      if (calendlyRef.current) {
        calendlyRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 transition-colors duration-300">
      <div className="bg-gradient-to-br from-brand-900 to-brand-700 dark:from-black dark:to-brand-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-sm p-4 rounded-full mb-6">
            <Calendar className="w-12 h-12 mx-auto" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 px-4">{t('appointment.title')}</h1>
          <p className="text-lg sm:text-xl text-brand-200 max-w-2xl mx-auto px-4">
            {t('appointment.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300">
          <div className="p-8 lg:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-brand-900 dark:text-white mb-4 flex items-center gap-3">
                <Calendar className="text-brand-500" size={28} />
                {t('appointment.selectTitle')}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {t('appointment.selectDesc')}
              </p>
            </div>
            
            {/* Widget Calendly */}
            <div 
              ref={calendlyRef}
              className="calendly-inline-widget min-h-[600px] sm:min-h-[700px] w-full"
              style={{ minHeight: '600px' }}
            />
            
            {/* Informations supplémentaires */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-slate-700">
              <div className="bg-brand-50 dark:bg-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-brand-900 dark:text-white mb-4 flex items-center gap-2">
                  <Clock size={20} className="text-brand-500" />
                  {t('appointment.infoTitle')}
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• {t('appointment.info1')}</li>
                  <li>• {t('appointment.info2')}</li>
                  <li>• {t('appointment.info3')}</li>
                  <li>• {t('appointment.info4')}</li>
                  <li>• {t('appointment.info5')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
