import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS } from '../data';

interface ConnectViewProps {
  onOpenBooking?: () => void;
}

export const ConnectView: React.FC<ConnectViewProps> = ({ onOpenBooking }) => {
  const { language } = useLanguage();

  const handleDirections = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('15 ATTA BANTHER KANPUR LUCKNOW KANPUR ROAD UNNAO 209801')}`, '_blank');
  };

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 md:py-16 flex flex-col gap-12">
      
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
        <img 
          alt="Tata Logo Centered" 
          src={COMPANY_DETAILS.tataLogoCenteredUrl} 
          className="h-20 md:h-24 mb-6 object-contain bg-white p-2 rounded-lg shadow-sm border border-[#c9c5d0]"
        />
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#0B0235] mb-4">
          {language === 'en' ? 'Connect With Us' : 'हमसे जुड़ें'}
        </h1>
        <p className="text-base md:text-lg text-[#48454f] leading-relaxed">
          {language === 'en'
            ? 'We are here to assist you with all your Tata commercial vehicle service needs in Kanpur & Unnao. Reach out to us via WhatsApp, phone, email, or visit our service centre.'
            : 'हम कानपुर और उन्नाव में आपके सभी टाटा कमर्शियल वाहन सेवा आवश्यकताओं में आपकी सहायता करने के लिए यहाँ हैं। व्हाट्सएप, फोन, ईमेल या हमारे सेवा केंद्र पर जाकर हमसे संपर्क करें।'}
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* WhatsApp Card */}
        <div className="bg-white border border-[#c9c5d0] rounded-xl p-8 flex flex-col items-center text-center hover:border-[#1E7D32] hover:shadow-lg transition-all duration-300 col-span-1">
          <div className="w-16 h-16 bg-[#1E7D32]/10 text-[#1E7D32] rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-3xl">forum</span>
          </div>
          <h2 className="text-xl font-bold text-[#0B0235] mb-2">
            {language === 'en' ? 'Instant Support' : 'तत्काल सहायता'}
          </h2>
          <p className="text-xs md:text-sm text-[#48454f] mb-6 flex-grow">
            {language === 'en'
              ? 'Need immediate assistance or breakdown support? Message us on WhatsApp for quick responses.'
              : 'क्या आपको तुरंत सहायता या ब्रेकडाउन सपोर्ट की आवश्यकता है? त्वरित प्रतिक्रिया के लिए हमें व्हाट्सएप पर संदेश भेजें।'}
          </p>
          <a
            href={`https://wa.me/${COMPANY_DETAILS.whatsapp}?text=Hi,%20I%20need%20assistance%20for%20my%20Tata%20commercial%20vehicle.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#1E7D32] text-white font-mono text-xs uppercase font-bold py-3 px-4 rounded hover:bg-[#1E7D32]/90 transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <span className="material-symbols-outlined text-base">chat</span>
            <span>{language === 'en' ? 'Chat on WhatsApp' : 'व्हाट्सएप पर चैट करें'}</span>
          </a>
        </div>

        {/* Email Support Card */}
        <div className="bg-white border border-[#c9c5d0] rounded-xl p-8 flex flex-col items-center text-center hover:border-[#2563EB] hover:shadow-lg transition-all duration-300 col-span-1">
          <div className="w-16 h-16 bg-[#2563EB]/10 text-[#2563EB] rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-3xl">mail</span>
          </div>
          <h2 className="text-xl font-bold text-[#0B0235] mb-1">
            {language === 'en' ? 'Email Support' : 'ईमेल सहायता'}
          </h2>
          <a 
            href={`mailto:${COMPANY_DETAILS.email}?subject=Tata%20Commercial%20Vehicle%20Service%20Inquiry`}
            className="text-xs font-mono font-bold text-[#2563EB] hover:underline mb-3 break-all"
          >
            {COMPANY_DETAILS.email}
          </a>
          <p className="text-xs md:text-sm text-[#48454f] mb-6 flex-grow">
            {language === 'en'
              ? 'Send us an email for detailed queries, fleet quotations, or AMC contract inquiries.'
              : 'विस्तृत प्रश्नों, फ्लीट कोटेशन या एएमसी अनुबंध पूछताछ के लिए हमें ईमेल भेजें।'}
          </p>
          <div className="w-full space-y-2 mt-auto">
            <a
              href={`mailto:${COMPANY_DETAILS.email}?subject=Tata%20Commercial%20Vehicle%20Service%20Inquiry`}
              className="w-full bg-[#2563EB] text-white font-mono text-xs uppercase font-bold py-3 px-4 rounded hover:bg-[#1D4ED8] transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span className="material-symbols-outlined text-base">send</span>
              <span>{language === 'en' ? 'Email Us' : 'हमें ईमेल करें'}</span>
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY_DETAILS.email}&su=Tata%20Commercial%20Vehicle%20Service%20Inquiry`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-[#2563EB] text-[#2563EB] font-mono text-[11px] uppercase font-bold py-2 px-3 rounded hover:bg-[#2563EB] hover:text-white transition-colors flex items-center justify-center gap-1.5"
            >
              <span>{language === 'en' ? 'Compose on Gmail' : 'जीमेल पर लिखें'}</span>
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
          </div>
        </div>

        {/* Visit Our Centre Card */}
        <div className="bg-white border border-[#c9c5d0] rounded-xl p-8 flex flex-col items-center text-center hover:border-[#4B5ECB] hover:shadow-lg transition-all duration-300 col-span-1">
          <div className="w-16 h-16 bg-[#4B5ECB]/10 text-[#4B5ECB] rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-3xl">location_on</span>
          </div>
          <h2 className="text-xl font-bold text-[#0B0235] mb-1">
            {language === 'en' ? 'Visit Our Centre' : 'हमारे केंद्र पर आएं'}
          </h2>
          <span className="text-[10px] font-mono text-[#4B5ECB] font-bold uppercase tracking-wider mb-3">
            {language === 'en' ? 'Tata Authorised Workshop' : 'टाटा अधिकृत वर्कशॉप'}
          </span>
          <p className="text-xs md:text-sm font-semibold text-[#1c1b1f] mb-6 leading-relaxed flex-grow">
            {language === 'en' ? COMPANY_DETAILS.addressEn : COMPANY_DETAILS.addressHi}
          </p>
          <button
            onClick={handleDirections}
            className="w-full border-2 border-[#0B0235] text-[#0B0235] font-mono text-xs uppercase font-bold py-3 px-4 rounded hover:bg-[#0B0235] hover:text-white transition-colors flex items-center justify-center gap-2 mt-auto"
          >
            <span className="material-symbols-outlined text-base">directions</span>
            <span>{language === 'en' ? 'Get Directions' : 'दिशा-निर्देश प्राप्त करें'}</span>
          </button>
        </div>

        {/* Service Form Card */}
        <div className="bg-[#F4F5F7] border border-[#c9c5d0] rounded-xl p-8 flex flex-col items-center text-center hover:border-[#4B5ECB] transition-all duration-300 col-span-1 md:col-span-2 lg:col-span-1">
          <div className="w-16 h-16 bg-[#0B0235]/10 text-[#0B0235] rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-3xl">assignment</span>
          </div>
          <h2 className="text-xl font-bold text-[#0B0235] mb-2">
            {language === 'en' ? 'Service Request Form' : 'सेवा अनुरोध फॉर्म'}
          </h2>
          <p className="text-xs md:text-sm text-[#48454f] mb-6 flex-grow">
            {language === 'en'
              ? 'Fill out our detailed booking form to schedule your next doorstep service or workshop diagnostics.'
              : 'अपनी अगली डोरस्टेप सेवा या वर्कशॉप डायग्नोस्टिक्स निर्धारित करने के लिए हमारा फॉर्म भरें।'}
          </p>
          <div className="w-full mt-auto">
            <a
              href={COMPANY_DETAILS.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#4B5ECB] text-white font-mono text-xs uppercase font-bold py-3.5 px-4 rounded hover:bg-[#0B0235] transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>{language === 'en' ? 'Open Google Booking Form' : 'गूगल बुकिंग फॉर्म खोलें'}</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
        </div>

      </div>

      {/* Direct Call & Emergency Assistance Banner */}
      <div className="bg-[#0B0235] text-white rounded-2xl p-8 md:p-12 border-2 border-[#4B5ECB] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-[#1E7D32] px-3 py-1 rounded text-xs font-mono font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">support_agent</span>
            {language === 'en' ? '24/7 Breakdown & Helpline Support' : '24/7 ब्रेकडाउन और हेल्पलाइन सहायता'}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            {language === 'en' ? 'Need Immediate Technician Dispatch?' : 'क्या तुरंत तकनीशियन की आवश्यकता है?'}
          </h3>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl">
            {language === 'en'
              ? 'Our Tata mobile breakdown unit is equipped with laptop diagnostics and genuine parts for Kanpur, Lucknow highway & Unnao route.'
              : 'हमारी टाटा मोबाइल ब्रेकडाउन यूनिट कानपुर, लखनऊ हाईवे और उन्नाव रूट के लिए लैपटॉप डायग्नोस्टिक्स और असली पार्ट्स से लैस है।'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
          <a
            href={`tel:${COMPANY_DETAILS.phone}`}
            className="px-8 py-3.5 bg-[#4B5ECB] text-white font-mono text-xs uppercase font-bold rounded hover:bg-white hover:text-[#0B0235] transition-colors text-center flex items-center justify-center gap-2 shadow-md"
          >
            <span className="material-symbols-outlined text-base">call</span>
            <span>{COMPANY_DETAILS.phoneFormatted}</span>
          </a>
        </div>
      </div>

    </div>
  );
};
