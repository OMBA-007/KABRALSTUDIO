import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const formRef = useRef<HTMLFormElement>(null);
  const isDevisRequest = new URLSearchParams(location.search).get('devis') === 'true';
  
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });

  useEffect(() => {
    if (isDevisRequest && formRef.current) {
      // Scroll vers le formulaire avec un petit délai pour laisser la page se charger
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, [isDevisRequest]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your interest! We will get back to you shortly.");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-20 transition-colors duration-300">
      <div className="bg-brand-900 dark:bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {isDevisRequest ? t('contact.devisTitle') : t('contact.title')}
          </h1>
          <p className="text-xl text-brand-200 max-w-2xl mx-auto">
            {isDevisRequest ? t('contact.devisSubtitle') : t('contact.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row transition-colors duration-300">
          
          {/* Form Section */}
          <div className="p-8 lg:p-12 lg:w-2/3" id="contact-form">
            <h2 className="text-2xl font-bold text-brand-900 dark:text-white mb-8">
              {isDevisRequest ? t('contact.devisFormTitle') : t('contact.formTitle')}
            </h2>
            <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.name')}</label>
                <input required type="text" name="name" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all" placeholder="John Doe" />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.company')}</label>
                <input type="text" name="company" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all" placeholder="Your Business Ltd." />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.email')}</label>
                <input required type="email" name="email" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.phone')}</label>
                <input required type="tel" name="phone" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all" placeholder="+225..." />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.service')}</label>
                <select name="service" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all">
                  <option value="">Select a service...</option>
                  <option value="Social Media">Social Media Management</option>
                  <option value="Branding">Branding & Identity</option>
                  <option value="Web">Web Development</option>
                  <option value="Ads">Digital Advertising</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.budget')}</label>
                <select name="budget" onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all">
                  <option value="">Select a budget...</option>
                  <option value="Starter">Under 200,000 XOF</option>
                  <option value="Medium">200,000 - 500,000 XOF</option>
                  <option value="Large">500,000+ XOF</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('contact.message')}</label>
                <textarea required name="message" rows={4} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:focus:ring-brand-900 outline-none transition-all" placeholder="Tell us about your goals and timeline..."></textarea>
              </div>
              <div className="col-span-2">
                <button type="submit" className="w-full bg-brand-500 text-white font-bold py-4 rounded-lg hover:bg-brand-600 transition-all shadow-lg flex items-center justify-center gap-2">
                  <Send size={20} /> {isDevisRequest ? t('contact.sendDevis') : t('contact.send')}
                </button>
              </div>
            </form>
          </div>

          {/* Info Section */}
          <div className="bg-brand-50 dark:bg-slate-800 p-8 lg:p-12 lg:w-1/3 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-slate-700 flex flex-col justify-between transition-colors duration-300">
            <div>
              <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-8">{t('contact.infoTitle')}</h3>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm text-brand-500 mr-4">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{t('contact.visit')}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">Plateau Doc (Coworking)<br/>Abidjan, Côte d'Ivoire</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm text-brand-500 mr-4">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{t('contact.emailUs')}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">hello@kabranstudio.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm text-brand-500 mr-4">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{t('contact.callUs')}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">+225 07 00 00 00 00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-white dark:bg-slate-700 p-6 rounded-2xl shadow-sm">
               <h4 className="font-bold text-brand-900 dark:text-white mb-2">{t('contact.hours')}</h4>
               <p className="text-sm text-gray-500 dark:text-gray-300 mb-1 flex justify-between"><span>Mon - Fri:</span> <span>9:00 AM - 6:00 PM</span></p>
               <p className="text-sm text-gray-500 dark:text-gray-300 flex justify-between"><span>Saturday:</span> <span>10:00 AM - 2:00 PM</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;