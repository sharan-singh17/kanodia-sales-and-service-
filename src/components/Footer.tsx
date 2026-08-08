import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS } from '../data';
import { PageView } from '../types';

interface FooterProps {
  onPageChange: (page: PageView) => void;
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onPageChange, onOpenBooking }) => {
  const { language } = useLanguage();

  return (
    <footer className="bg-[#0B0235] border-t-4 border-[#4B5ECB] w-full text-white mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-12 py-12 max-w-[1280px] mx-auto">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="text-white font-bold text-xl flex items-center gap-3">
            <img 
              alt="Tata Logo Small" 
              src={COMPANY_DETAILS.tataLogoUrl} 
              className="h-8 object-contain bg-white p-1 rounded-sm"
            />
            <span>KSS Care</span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            {language === 'en'
              ? 'Authorised Tata Motors Commercial Vehicle Service Centre providing heavy-duty maintenance, laptop diagnostics, and genuine spare parts.'
              : 'वाणिज्यिक वाहनों के लिए भारी-भरकम रखरखाव, लैपटॉप डायग्नोस्टिक्स और असली स्पेयर पार्ट्स प्रदान करने वाला अधिकृत टाटा अधिकृत सर्विस सेंटर।'}
          </p>
          <div className="text-xs text-[#e5e1e6]/80 flex items-start gap-2 mt-1">
            <span className="material-symbols-outlined text-sm text-[#4B5ECB] shrink-0 mt-0.5">verified_user</span>
            <span>
              {language === 'en' ? '30 Years of Automotive Service Excellence' : '30 वर्षों की ऑटोमोटिव सेवा उत्कृष्टता'}
            </span>
          </div>
        </div>

        {/* Services Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-white text-base">
            {language === 'en' ? 'Services' : 'सेवाएं'}
          </h4>
          <ul className="flex flex-col gap-2 text-xs text-gray-300">
            <li>
              <a 
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline transition-colors text-left inline-block"
              >
                {language === 'en' ? 'Doorstep Fleet Service' : 'डोरस्टेप फ्लीट सर्विस'}
              </a>
            </li>
            <li>
              <a 
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline transition-colors text-left inline-block"
              >
                {language === 'en' ? 'Basic Service' : 'बेसिक सर्विस'}
              </a>
            </li>
            <li>
              <a 
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline transition-colors text-left inline-block"
              >
                {language === 'en' ? 'Advance Laptop Diagnostics' : 'एडवांस लैपटॉप डायग्नोस्टिक्स'}
              </a>
            </li>
            <li>
              <a 
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline transition-colors text-left inline-block"
              >
                {language === 'en' ? 'Authentic DEF & Spare Parts' : 'असली डीईएफ और स्पेयर पार्ट्स'}
              </a>
            </li>
          </ul>
        </div>

        {/* Navigation & Legal */}
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-white text-base">
            {language === 'en' ? 'Quick Navigation' : 'त्वरित नेविगेशन'}
          </h4>
          <ul className="flex flex-col gap-2 text-xs text-gray-300">
            <li>
              <button onClick={() => onPageChange('home')} className="hover:text-white underline transition-colors">
                {language === 'en' ? 'Home' : 'होम'}
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('about')} className="hover:text-white underline transition-colors">
                {language === 'en' ? 'About Us' : 'हमारे बारे में'}
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('connect')} className="hover:text-white underline transition-colors">
                {language === 'en' ? 'Connect Us' : 'हमसे संपर्क करें'}
              </button>
            </li>
            <li className="pt-2 text-[11px] text-gray-400">
              {language === 'en' ? 'Privacy Policy | Terms of Service' : 'गोपनीयता नीति | सेवा की शर्तें'}
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-white text-base">
            {language === 'en' ? 'Contact Us' : 'संपर्क करें'}
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-300">
            <li>
              <a 
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm text-[#4B5ECB]">call</span>
                <span>{COMPANY_DETAILS.phoneFormatted}</span>
              </a>
            </li>
            <li>
              <a 
                href={`https://wa.me/${COMPANY_DETAILS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm text-[#1E7D32]">chat</span>
                <span>WhatsApp: {COMPANY_DETAILS.whatsappFormatted}</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-sm text-[#4B5ECB] shrink-0 mt-0.5">location_on</span>
              <span>
                {language === 'en' ? COMPANY_DETAILS.addressEn : COMPANY_DETAILS.addressHi}
              </span>
            </li>
            <li>
              <a 
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="hover:text-white transition-colors flex items-center gap-2 break-all"
              >
                <span className="material-symbols-outlined text-sm text-[#4B5ECB]">mail</span>
                <span>{COMPANY_DETAILS.email}</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Copyright */}
        <div className="col-span-1 md:col-span-4 mt-6 pt-6 border-t border-white/10 text-center">
          <p className="font-mono text-xs text-gray-400">
            © 2024 Kanodia Sales & Service | Tata Authorised Service Centre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
