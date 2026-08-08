import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS } from '../data';
import { PageView } from '../types';

interface NavbarProps {
  currentPage: PageView;
  onPageChange: (page: PageView) => void;
  onOpenBooking?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, onOpenBooking }) => {
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageView) => {
    onPageChange(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#0B0235] shadow-md sticky top-0 z-40 w-full border-b-2 border-[#4B5ECB]">
      <div className="flex justify-between items-center px-4 md:px-12 py-3.5 w-full max-w-[1280px] mx-auto">
        {/* Brand / Tata Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => handleNavClick('home')}
        >
          <img 
            alt="Tata Logo" 
            src={COMPANY_DETAILS.tataLogoUrl} 
            className="h-8 md:h-9 object-contain bg-white p-1 rounded-sm shadow-xs transition-transform group-hover:scale-105"
          />
          <div className="text-white font-bold text-base md:text-xl tracking-tight leading-tight">
            Kanodia Sales & Service
            <span className="block text-xs md:text-sm font-mono font-semibold text-white uppercase tracking-wide mt-0.5">
              {language === 'en' ? 'Tata Authorised Service Centre' : 'टाटा अधिकृत सर्विस सेंटर'}
            </span>
          </div>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7">
          <button 
            onClick={() => handleNavClick('home')}
            className={`text-sm transition-colors duration-200 py-1 ${
              currentPage === 'home'
                ? 'text-[#4B5ECB] border-b-2 border-[#4B5ECB] font-semibold'
                : 'text-white opacity-90 hover:opacity-100 hover:text-[#4B5ECB]'
            }`}
          >
            {language === 'en' ? 'Home' : 'होम'}
          </button>

          <button 
            onClick={() => handleNavClick('about')}
            className={`text-sm transition-colors duration-200 py-1 ${
              currentPage === 'about'
                ? 'text-[#4B5ECB] border-b-2 border-[#4B5ECB] font-semibold'
                : 'text-white opacity-90 hover:opacity-100 hover:text-[#4B5ECB]'
            }`}
          >
            {language === 'en' ? 'About Us' : 'हमारे बारे में'}
          </button>

          <button 
            onClick={() => handleNavClick('connect')}
            className={`text-sm transition-colors duration-200 py-1 ${
              currentPage === 'connect'
                ? 'text-[#4B5ECB] border-b-2 border-[#4B5ECB] font-semibold'
                : 'text-white opacity-90 hover:opacity-100 hover:text-[#4B5ECB]'
            }`}
          >
            {language === 'en' ? 'Connect Us' : 'हमसे संपर्क करें'}
          </button>

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-white/10 rounded p-0.5 border border-white/20 ml-2">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded-sm transition-all ${
                language === 'en' 
                  ? 'bg-[#4B5ECB] text-white shadow-xs font-bold' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded-sm transition-all ${
                language === 'hi' 
                  ? 'bg-[#4B5ECB] text-white shadow-xs font-bold' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              HI
            </button>
          </div>
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <a 
            href={`tel:${COMPANY_DETAILS.phone}`}
            className="font-mono text-xs uppercase tracking-wider border border-white/80 text-white px-3.5 py-2 rounded hover:bg-white hover:text-[#0B0235] transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">call</span>
            {language === 'en' ? 'Call Now' : 'अभी कॉल करें'}
          </a>

          <a 
            href={COMPANY_DETAILS.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider bg-[#4B5ECB] text-white px-4 py-2 rounded font-bold shadow-md hover:bg-opacity-90 transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">build</span>
            {language === 'en' ? 'Book Service' : 'सर्विस बुक करें'}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <div className="flex items-center bg-white/10 rounded p-0.5 border border-white/20">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 text-xs font-mono rounded ${language === 'en' ? 'bg-[#4B5ECB] text-white font-bold' : 'text-white/70'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('hi')}
              className={`px-2 py-0.5 text-xs font-mono rounded ${language === 'hi' ? 'bg-[#4B5ECB] text-white font-bold' : 'text-white/70'}`}
            >
              HI
            </button>
          </div>

          <button 
            aria-label="Toggle Navigation Menu" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-1 text-2xl hover:text-[#4B5ECB] transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0235] border-t border-[#4B5ECB]/30 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3 font-medium">
            <button 
              onClick={() => handleNavClick('home')}
              className={`text-left py-2 border-b border-white/10 text-base ${
                currentPage === 'home' ? 'text-[#4B5ECB] font-bold' : 'text-white'
              }`}
            >
              {language === 'en' ? 'Home' : 'होम'}
            </button>

            <button 
              onClick={() => handleNavClick('about')}
              className={`text-left py-2 border-b border-white/10 text-base ${
                currentPage === 'about' ? 'text-[#4B5ECB] font-bold' : 'text-white'
              }`}
            >
              {language === 'en' ? 'About Us' : 'हमारे बारे में'}
            </button>

            <button 
              onClick={() => handleNavClick('connect')}
              className={`text-left py-2 border-b border-white/10 text-base ${
                currentPage === 'connect' ? 'text-[#4B5ECB] font-bold' : 'text-white'
              }`}
            >
              {language === 'en' ? 'Connect Us' : 'हमसे संपर्क करें'}
            </button>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a 
              href={COMPANY_DETAILS.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-[#4B5ECB] text-white font-mono text-xs uppercase tracking-wider rounded font-bold shadow-md flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">build</span>
              {language === 'en' ? 'Book Service' : 'सर्विस बुक करें'}
            </a>

            <a 
              href={`tel:${COMPANY_DETAILS.phone}`}
              className="w-full text-center py-2.5 border border-white text-white font-mono text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">call</span>
              {language === 'en' ? 'Call Now: 9838828551' : 'अभी कॉल करें: 9838828551'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
