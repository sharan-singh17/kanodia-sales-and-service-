import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_DETAILS, SERVICES } from '../data';
import { BookingFormData } from '../types';

interface BookServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultServiceId?: string;
}

export const BookServiceModal: React.FC<BookServiceModalProps> = ({ isOpen, onClose, defaultServiceId }) => {
  const { language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    vehicleType: 'Heavy Commercial Truck (Tata Prima/Signa)',
    vehicleNumber: '',
    serviceType: defaultServiceId ? SERVICES.find(s => s.id === defaultServiceId)?.titleEn || 'Doorstep Fleet Service' : 'Doorstep Fleet Service',
    preferredDate: '',
    location: '',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  const vehicleOptions = [
    { en: 'Heavy Commercial Truck (Tata Prima/Signa/LPT)', hi: 'हैवी कमर्शियल ट्रक (टाटा प्राइमा/सिग्ना)' },
    { en: 'Medium Commercial Vehicle (Tata Ultra/407)', hi: 'मीडियम कमर्शियल व्हीकल (टाटा अल्ट्रा/407)' },
    { en: 'Commercial Bus / Staff Carrier', hi: 'कमर्शियल बस / स्टाफ कैरियर' },
    { en: 'Small Commercial Vehicle (Tata Ace/Intra)', hi: 'स्मॉल कमर्शियल व्हीकल (टाटा एइस/इंट्रा)' },
    { en: 'Other Tata Fleet / Specialised Vehicle', hi: 'अन्य टाटा फ्लीट / विशेष वाहन' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-xl shadow-2xl border border-outline-variant w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B0235] text-white p-6 rounded-t-xl border-b-2 border-[#4B5ECB] flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#4B5ECB] text-2xl">build_circle</span>
            <div>
              <h3 className="font-semibold text-lg md:text-xl text-white">
                {language === 'en' ? 'Book Tata Fleet Service' : 'टाटा फ्लीट सर्विस बुक करें'}
              </h3>
              <p className="text-xs text-white/80">
                {language === 'en' 
                  ? 'Authorised Doorstep Care & Workshop Diagnostics' 
                  : 'अधिकृत डोरस्टेप देखभाल और वर्कशॉप डायग्नोस्टिक्स'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#1E7D32]/10 text-[#1E7D32] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h4 className="text-2xl font-bold text-[#0B0235]">
                {language === 'en' ? 'Service Request Received!' : 'सर्विस अनुरोध प्राप्त हुआ!'}
              </h4>
              <p className="text-[#48454f] max-w-md mx-auto text-sm md:text-base">
                {language === 'en'
                  ? `Thank you, ${formData.fullName}. Our Tata certified service manager will call you shortly at ${formData.phone} to confirm technician dispatch.`
                  : `धन्यवाद, ${formData.fullName}। हमारे टाटा प्रमाणित सेवा प्रबंधक तकनीशियन भेजने की पुष्टि के लिए जल्द ही आपसे ${formData.phone} पर संपर्क करेंगे।`}
              </p>

              <div className="bg-[#F4F5F7] p-4 rounded-lg border border-[#c9c5d0] text-left text-sm space-y-1 my-6 max-w-md mx-auto">
                <div className="font-semibold text-[#0B0235] pb-1 border-b border-[#c9c5d0]">
                  {language === 'en' ? 'Request Summary:' : 'अनुरोध सारांश:'}
                </div>
                <div><span className="text-[#787680]">{language === 'en' ? 'Vehicle:' : 'वाहन:'}</span> {formData.vehicleType} ({formData.vehicleNumber || 'N/A'})</div>
                <div><span className="text-[#787680]">{language === 'en' ? 'Service:' : 'सेवा:'}</span> {formData.serviceType}</div>
                <div><span className="text-[#787680]">{language === 'en' ? 'Location:' : 'स्थान:'}</span> {formData.location || 'Kanpur / Unnao Area'}</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsapp}?text=Hi,%20I%20just%20submitted%20a%20service%20booking%20for%20${encodeURIComponent(formData.vehicleNumber)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#1E7D32] text-white rounded font-medium text-sm hover:bg-[#1E7D32]/90 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  {language === 'en' ? 'Chat on WhatsApp' : 'व्हाट्सएप पर चैट करें'}
                </a>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-[#0B0235] text-white rounded font-medium text-sm hover:bg-[#0B0235]/90"
                >
                  {language === 'en' ? 'Done' : 'संपन्न'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form Option Banner */}
              <div className="bg-[#e5deff] p-3 rounded-lg border border-[#c8bffa] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs md:text-sm">
                <span className="text-[#1b1344] font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">description</span>
                  {language === 'en' ? 'Prefer Google Form link?' : 'गूगल फॉर्म लिंक पसंद करते हैं?'}
                </span>
                <a
                  href={COMPANY_DETAILS.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-[#4B5ECB] text-white rounded font-medium hover:bg-[#0B0235] transition-colors shrink-0 flex items-center gap-1"
                >
                  <span>{language === 'en' ? 'Open Official Form' : 'आधिकारिक फॉर्म खोलें'}</span>
                  <span className="material-symbols-outlined text-xs">open_in_new</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Full Name *' : 'पूरा नाम *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'en' ? 'e.g. Rajesh Kumar' : 'उदा. राजेश कुमार'}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Phone Number *' : 'फोन नंबर *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9838828551"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Vehicle Model / Type *' : 'वाहन मॉडल / प्रकार *'}
                  </label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  >
                    {vehicleOptions.map((opt, idx) => (
                      <option key={idx} value={opt.en}>
                        {language === 'en' ? opt.en : opt.hi}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Vehicle Registration Number' : 'वाहन पंजीकरण संख्या'}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. UP 78 AT 1234"
                    value={formData.vehicleNumber}
                    onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Service Category *' : 'सेवा श्रेणी *'}
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  >
                    {SERVICES.map((serv) => (
                      <option key={serv.id} value={serv.titleEn}>
                        {language === 'en' ? serv.titleEn : serv.titleHi}
                      </option>
                    ))}
                    <option value="DEF Refill / Genuine Parts">
                      {language === 'en' ? 'DEF Refill / Genuine Parts' : 'डीईएफ रिफिल / असली पार्ट्स'}
                    </option>
                    <option value="Emergency Breakdown Repair">
                      {language === 'en' ? 'Emergency Breakdown Repair' : 'आपातकालीन ब्रेकडाउन मरम्मत'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                    {language === 'en' ? 'Preferred Service Date' : 'पसंदीदा सेवा तिथि'}
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                  {language === 'en' ? 'Service Location / Address (Depot / Breakdown Point) *' : 'सेवा स्थान / पता (डिपो / ब्रेकडाउन प्वाइंट) *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={language === 'en' ? 'e.g. Kanpur-Lucknow Highway, Unnao Industrial Area' : 'उदा. कानपुर-लखनऊ राजमार्ग, उन्नाव औद्योगिक क्षेत्र'}
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B0235] uppercase mb-1">
                  {language === 'en' ? 'Additional Notes / Fault Codes' : 'अतिरिक्त विवरण / फॉल्ट कोड'}
                </label>
                <textarea
                  rows={2}
                  placeholder={language === 'en' ? 'Describe issue or requirements...' : 'समस्या या आवश्यकताओं का वर्णन करें...'}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-[#c9c5d0] rounded text-sm focus:outline-none focus:border-[#4B5ECB]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#4B5ECB] text-white font-semibold rounded hover:bg-[#0B0235] transition-colors shadow-md text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">send</span>
                  {language === 'en' ? 'Confirm Service Request' : 'सर्विस अनुरोध की पुष्टि करें'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-6 bg-gray-100 text-[#48454f] font-semibold rounded hover:bg-gray-200 transition-colors text-sm uppercase"
                >
                  {language === 'en' ? 'Cancel' : 'रद्द करें'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
