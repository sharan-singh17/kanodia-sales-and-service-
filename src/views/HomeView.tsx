import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS, SERVICES, GALLERY_IMAGES } from '../data';
import { GalleryImage, PageView } from '../types';

interface HomeViewProps {
  onOpenBooking?: (serviceId?: string) => void;
  onSelectImage: (img: GalleryImage) => void;
  onPageChange: (page: PageView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onOpenBooking, onSelectImage, onPageChange }) => {
  const { language } = useLanguage();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-white w-full pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden border-b border-[#c9c5d0]">
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, #0B0235 1px, transparent 0)', 
            backgroundSize: '32px 32px' 
          }}
        />
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Text Column */}
          <div className="flex-1 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 bg-[#F4F5F7] px-3.5 py-1.5 rounded-full border border-[#c9c5d0] w-fit">
              <span className="material-symbols-outlined text-[#1E7D32] text-sm font-bold">verified</span>
              <span className="font-mono text-xs font-semibold text-[#48454f] uppercase tracking-wider">
                {language === 'en' ? 'TATA AUTHORISED SERVICE' : 'टाटा अधिकृत सर्विस'}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-[#0B0235] uppercase tracking-tight leading-tight">
              {language === 'en' ? 'Doorstep Fleet Service' : 'डोरस्टेप फ्लीट सर्विस'}
            </h1>

            <h2 className="text-lg md:text-xl font-medium text-[#4B5ECB]">
              {language === 'en' ? 'Your Service, at Your Location' : 'आपकी सेवा, आपके स्थान पर'}
            </h2>

            <p className="text-base md:text-lg text-[#48454f] leading-relaxed max-w-2xl">
              {language === 'en'
                ? 'Professional, heavy-duty maintenance for Tata buses and commercial trucks delivered directly to your depot or breakdown location. Minimize downtime with our certified mobile mechanics.'
                : 'टाटा बसों और वाणिज्यिक ट्रकों के लिए पेशेवर, भारी-भरकम रखरखाव सीधे आपके डिपो या ब्रेकडाउन स्थान पर दिया जाता है। हमारे प्रमाणित मोबाइल मैकेनिकों के साथ डाउनटाइम को कम करें।'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-[#4B5ECB] text-white rounded font-mono text-xs md:text-sm uppercase font-bold hover:bg-[#0B0235] transition-all shadow-md flex items-center gap-2 group inline-flex"
              >
                <span>{language === 'en' ? 'Book Now' : 'अभी बुक करें'}</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>

              <a
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="px-6 py-3.5 border-2 border-[#0B0235] text-[#0B0235] rounded font-mono text-xs md:text-sm uppercase font-bold hover:bg-[#0B0235] hover:text-white transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">call</span>
                <span>{language === 'en' ? 'Call: 9838828551' : 'कॉल: 9838828551'}</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#c9c5d0]/60 max-w-lg mt-2">
              <div>
                <div className="text-xl md:text-2xl font-bold text-[#0B0235]">30+</div>
                <div className="text-xs text-[#48454f]">{language === 'en' ? 'Years Experience' : 'वर्षों का अनुभव'}</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-[#0B0235]">100%</div>
                <div className="text-xs text-[#48454f]">{language === 'en' ? 'Genuine Parts' : 'असली पार्ट्स'}</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-[#0B0235]">Pan-India</div>
                <div className="text-xs text-[#48454f]">{language === 'en' ? 'Digital Records' : 'डिजिटल रिकॉर्ड'}</div>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="flex-1 w-full relative">
            <div className="absolute -inset-3 bg-[#e5deff] rounded-2xl -z-10 rotate-2 opacity-70"></div>
            <div className="bg-white p-3 rounded-2xl shadow-xl border border-[#c9c5d0] overflow-hidden">
              <div className="relative group overflow-hidden rounded-xl">
                <img 
                  alt="Tata Commercial Fleet Service" 
                  src={COMPANY_DETAILS.heroPatternImgUrl}
                  className="w-full h-[320px] md:h-[400px] object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0235]/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#4B5ECB] text-[10px] font-mono font-bold uppercase rounded">
                      {language === 'en' ? 'Mobile Care' : 'मोबाइल केयर'}
                    </span>
                    <span className="text-xs text-white/80 font-mono">Kanpur & Unnao</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold">
                    {language === 'en' ? 'On-Site Diagnostic & Fleet Maintenance' : 'ऑन-साइट डायग्नोस्टिक और फ्लीट रखरखाव'}
                  </h3>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Service Portfolios Section */}
      <section className="py-16 md:py-24 bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12">
          <div className="flex flex-col items-center text-center mb-14 gap-2">
            <span className="text-xs font-mono font-semibold text-[#4B5ECB] uppercase tracking-widest">
              {language === 'en' ? 'AUTHORISED TATA SERVICES' : 'अधिकृत टाटा सेवाएं'}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0B0235]">
              {language === 'en' ? 'Service Portfolios' : 'सर्विस पोर्टफोलियो'}
            </h2>
            <p className="text-[#48454f] text-sm md:text-base max-w-2xl">
              {language === 'en' 
                ? 'Comprehensive maintenance plans tailored for heavy commercial trucks and buses.'
                : 'भारी वाणिज्यिक ट्रकों और बसों के लिए तैयार की गई व्यापक रखरखाव योजनाएं।'}
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((serv) => (
              <div 
                key={serv.id}
                className="bg-white rounded-xl border border-[#c9c5d0] overflow-hidden hover:border-[#4B5ECB] hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
              >
                <div className="h-1.5 w-full bg-[#4B5ECB]"></div>
                
                <div className="p-6 md:p-8 flex-col flex flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#e5deff] flex items-center justify-center rounded-lg text-[#4B5ECB] shrink-0">
                      <span className="material-symbols-outlined text-2xl">
                        {serv.id === 'doorstep-service' ? 'local_shipping' : serv.id === 'advance-service' ? 'laptop_mac' : 'build'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-semibold text-[#1E7D32] uppercase tracking-wider block">
                        {language === 'en' ? serv.tagEn : serv.tagHi}
                      </span>
                      <h3 className="text-xl font-bold text-[#0B0235]">
                        {language === 'en' ? serv.titleEn : serv.titleHi}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-[#48454f] leading-relaxed mb-6">
                    {language === 'en' ? serv.descriptionEn : serv.descriptionHi}
                  </p>

                  <div className="space-y-2 mb-6 flex-grow">
                    <div className="text-xs font-mono font-bold text-[#0B0235] uppercase mb-2">
                      {language === 'en' ? 'Included Checklist:' : 'शामिल चेकलिस्ट:'}
                    </div>
                    {(language === 'en' ? serv.featuresEn : serv.featuresHi).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#1c1b1f]">
                        <span className="material-symbols-outlined text-[#1E7D32] text-base shrink-0">check_circle</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-[#F4F5F7] rounded text-xs text-[#48454f] mb-6 border border-[#c9c5d0]/50">
                    <span className="font-semibold text-[#0B0235]">
                      {language === 'en' ? 'Recommended: ' : 'अनुशंसित: '}
                    </span>
                    {language === 'en' ? serv.recommendedForEn : serv.recommendedForHi}
                  </div>

                  <a
                    href={COMPANY_DETAILS.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 border-2 border-[#0B0235] text-[#0B0235] rounded font-mono text-xs uppercase font-bold hover:bg-[#0B0235] hover:text-white transition-colors mt-auto flex items-center justify-center gap-2"
                  >
                    <span>{language === 'en' ? 'Book Plan' : 'योजना बुक करें'}</span>
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Gallery Section */}
      <section className="py-16 md:py-24 bg-white border-t border-b border-[#c9c5d0]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <span className="text-xs font-mono font-semibold text-[#4B5ECB] uppercase tracking-widest block mb-1">
                {language === 'en' ? 'PROVEN FIELD OPERATIONS' : 'सिद्ध क्षेत्र संचालन'}
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#0B0235]">
                {language === 'en' ? 'Fleet Gallery' : 'फ्लीट गैलरी'}
              </h2>
              <p className="text-[#48454f] text-sm md:text-base mt-1">
                {language === 'en' ? 'Real-world service delivery across commercial sectors.' : 'वाणिज्यिक क्षेत्रों में वास्तविक दुनिया की सेवा वितरण।'}
              </p>
            </div>

            <button
              onClick={() => onPageChange('about')}
              className="flex items-center gap-2 text-[#4B5ECB] font-mono text-xs uppercase font-bold hover:underline"
            >
              <span>{language === 'en' ? 'View Service Standards' : 'सर्विस मानक देखें'}</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Bento Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
            {GALLERY_IMAGES.map((img) => (
              <div 
                key={img.id}
                onClick={() => onSelectImage(img)}
                className={`${img.colSpan || 'md:col-span-4'} bg-[#F4F5F7] rounded-xl overflow-hidden border border-[#c9c5d0] relative group cursor-pointer shadow-xs hover:shadow-lg transition-all duration-300`}
              >
                <img 
                  src={img.url} 
                  alt={language === 'en' ? img.titleEn : img.titleHi}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0235]/90 via-[#0B0235]/20 to-transparent flex flex-col justify-end p-5 text-white transition-opacity duration-300">
                  <span className="text-[10px] font-mono uppercase text-[#4B5ECB] tracking-wider font-bold mb-1 bg-[#0B0235]/80 px-2 py-0.5 rounded w-fit">
                    {language === 'en' ? img.categoryEn : img.categoryHi}
                  </span>
                  <h4 className="text-base md:text-lg font-bold text-white group-hover:text-[#4B5ECB] transition-colors flex items-center justify-between">
                    <span>{language === 'en' ? img.titleEn : img.titleHi}</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">zoom_in</span>
                  </h4>
                </div>
              </div>
            ))}

            {/* CTA Bento Card */}
            <div className="md:col-span-12 bg-[#F4F5F7] rounded-xl overflow-hidden border border-[#c9c5d0] p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-[#4B5ECB] transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0B0235] text-white rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl">photo_library</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#0B0235]">
                    {language === 'en' ? 'Need On-Site Maintenance for Your Fleet?' : 'क्या आपकी फ्लीट को ऑन-साइट रखरखाव की आवश्यकता है?'}
                  </h4>
                  <p className="text-xs md:text-sm text-[#48454f]">
                    {language === 'en' 
                      ? 'Our certified technicians are ready with laptop diagnostics tools across Kanpur & Unnao.'
                      : 'हमारे प्रमाणित तकनीशियन कानपुर और उन्नाव में लैपटॉप डायग्नोस्टिक्स टूल के साथ तैयार हैं।'}
                  </p>
                </div>
              </div>

              <a
                href={COMPANY_DETAILS.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#1E7D32] text-white font-mono text-xs uppercase font-bold rounded hover:bg-[#1E7D32]/90 transition-colors shrink-0 flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">build</span>
                <span>{language === 'en' ? 'Request Doorstep Care' : 'डोरस्टेप देखभाल का अनुरोध करें'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
