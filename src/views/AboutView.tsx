import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS, WHY_CHOOSE_US } from '../data';

interface AboutViewProps {
  onOpenBooking?: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenBooking }) => {
  const { language } = useLanguage();

  return (
    <div className="flex flex-col w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 md:py-16 gap-16">
      
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 text-[#4B5ECB] font-mono text-xs uppercase tracking-wider font-bold">
            <span className="material-symbols-outlined text-xl">precision_manufacturing</span>
            <span>{language === 'en' ? 'About Kanodia Sales & Service' : 'कनोडिया सेल्स एंड सर्विस के बारे में'}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#0B0235] leading-tight">
            {language === 'en'
              ? 'Bringing Expert Tata Fleet Care to Your Doorstep.'
              : 'टाटा फ्लीट केयर विशेषज्ञ अब आपके द्वार पर।'}
          </h1>

          <div className="flex flex-col gap-3">
            <p className="text-base md:text-lg text-[#48454f] leading-relaxed font-normal">
              {language === 'en'
                ? 'KSS Doorstep Fleet Care brings professional Tata bus and truck servicing directly to your location in Kanpur & Unnao. We are proudly backed by Kanodia Tata Service Centre, a name trusted by commercial vehicle owners for three decades.'
                : 'केएसएस डोरस्टेप फ्लीट केयर सीधे कानपुर और उन्नाव में आपके स्थान पर पेशेवर टाटा बस और ट्रक सर्विसिंग लाता है। हमें कनोडिया टाटा सर्विस सेंटर का गर्व से समर्थन प्राप्त है, जो तीन दशकों से वाणिज्यिक वाहन मालिकों द्वारा विश्वसनीय नाम है।'}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-l-4 border-[#4B5ECB] pl-4 py-1 bg-[#F4F5F7] rounded-r-lg">
            <p className="text-sm md:text-base text-[#48454f] leading-relaxed">
              {language === 'en'
                ? 'That legacy of technical expertise and genuine service standards now comes straight to your doorstep — saving fleet owners and drivers the time, cost, and downtime of towing vehicles to a workshop. Our mission is simple: keep your buses and trucks running with minimum disruption to your business, through reliable, on-site maintenance and repair carried out by trained Tata-experienced technicians.'
                : 'तकनीकी विशेषज्ञता और वास्तविक सेवा मानकों की वह विरासत अब सीधे आपके दरवाजे पर आती है - बेड़े के मालिकों और ड्राइवरों को वाहनों को कार्यशाला में ले जाने के समय, लागत और डाउनटाइम की बचत होती है। हमारा मिशन सरल है: प्रशिक्षित टाटा-अनुभवी तकनीशियनों द्वारा किए गए विश्वसनीय, ऑन-साइट रखरखाव और मरम्मत के माध्यम से, आपके व्यवसाय में न्यूनतम व्यवधान के साथ आपकी बसों और ट्रकों को चालू रखना।'}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href={COMPANY_DETAILS.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#4B5ECB] text-white font-mono text-xs uppercase font-bold rounded hover:bg-[#0B0235] transition-colors shadow-md flex items-center gap-2 inline-flex"
            >
              <span className="material-symbols-outlined text-sm">build</span>
              <span>{language === 'en' ? 'Book Doorstep Care' : 'डोरस्टेप केयर बुक करें'}</span>
            </a>

            <a
              href={`tel:${COMPANY_DETAILS.phone}`}
              className="px-6 py-3 border border-[#0B0235] text-[#0B0235] font-mono text-xs uppercase font-bold rounded hover:bg-[#0B0235] hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">call</span>
              <span>{language === 'en' ? 'Direct Helpline' : 'प्रत्यक्ष हेल्पलाइन'}</span>
            </a>
          </div>
        </div>

        {/* Truck Photo Container */}
        <div className="relative h-full min-h-[360px] md:min-h-[440px] rounded-2xl overflow-hidden shadow-xl border border-[#c9c5d0]">
          <div 
            className="bg-cover bg-center w-full h-full absolute inset-0 transition-transform duration-700 hover:scale-105" 
            style={{ backgroundImage: `url('${COMPANY_DETAILS.heroTruckImgUrl}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0235]/90 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
            <span className="text-[#4B5ECB] font-mono text-xs font-bold uppercase tracking-widest mb-1">
              Kanodia Tata Service Centre
            </span>
            <p className="text-white font-mono text-sm md:text-base font-bold uppercase tracking-widest">
              {language === 'en' ? '30 Years of Trusted Service' : '30 वर्षों की विश्वसनीय सेवा'}
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Grid Section */}
      <section className="flex flex-col gap-8 bg-white p-6 md:p-10 rounded-2xl border border-[#c9c5d0] shadow-sm relative overflow-hidden">
        {/* Top accent border line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-[#4B5ECB]"></div>

        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-mono font-semibold text-[#4B5ECB] uppercase tracking-widest">
            {language === 'en' ? 'CORE ADVANTAGES' : 'मुख्य लाभ'}
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0B0235]">
            {language === 'en' ? 'Why Choose Us' : 'हमें क्यों चुनें'}
          </h2>
          <p className="text-sm md:text-base text-[#48454f]">
            {language === 'en'
              ? "Uncompromising quality, genuine parts, and transparent processes engineered for your fleet's uptime."
              : 'आपके बेड़े के अपटाइम के लिए तैयार की गई असम्बद्ध गुणवत्ता, वास्तविक स्पेयर पार्ट्स और पारदर्शी प्रक्रियाएं।'}
          </p>
        </div>

        {/* 9 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {WHY_CHOOSE_US.map((item) => (
            <div 
              key={item.id}
              className="bg-[#F4F5F7] p-6 rounded-xl border border-[#c9c5d0] flex gap-4 hover:border-[#4B5ECB] hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-white rounded-lg border border-[#c9c5d0] flex items-center justify-center shrink-0 text-[#4B5ECB] group-hover:bg-[#4B5ECB] group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-base md:text-lg font-bold text-[#0B0235] group-hover:text-[#4B5ECB] transition-colors">
                  {language === 'en' ? item.titleEn : item.titleHi}
                </h3>
                <p className="text-xs md:text-sm text-[#48454f] leading-relaxed">
                  {language === 'en' ? item.descriptionEn : item.descriptionHi}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
