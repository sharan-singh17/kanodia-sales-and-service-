import { ServicePortfolio, WhyChooseUsCard, GalleryImage } from './types';
import tataTruckInspectionImg from './assets/images/tata_truck_inspection_1786186437498.jpg';
import tataCabinRepairImg from './assets/images/tata_cabin_repair_1786186452614.jpg';
import tataFleetYardImg from './assets/images/tata_fleet_yard_1786186469491.jpg';
import tataMobileServiceImg from './assets/images/tata_mobile_service_1786186488984.jpg';
import tataSchoolBus1Img from './assets/images/tata_school_bus_1_1786189564061.jpg';
import tataSchoolBus2Img from './assets/images/tata_school_bus_2_1786189581956.jpg';

export const COMPANY_DETAILS = {
  name: 'Kanodia Sales & Service',
  subtitleEn: 'Authorised Tata Motors Commercial Vehicle Service Centre',
  subtitleHi: 'टाटा अधिकृत कमर्शियल वाहन सर्विस सेंटर',
  phone: '9838828551',
  phoneFormatted: '+91 98388 28551',
  whatsapp: '9198735288',
  whatsappFormatted: '+91 91987 35288',
  email: 'kanodiasalesandservice@gmail.com',
  addressEn: '15, ATTA BANTHER, KANPUR LUCKNOW - KANPUR ROAD UNNAO 209801',
  addressHi: '15, अट्टा बंथर, कानपुर लखनऊ - कानपुर रोड उन्नाव 209801',
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd2INop25MWfzpeumgwV3c6JIFL8XZ8wdlYZVv-hRLEChzMUw/viewform?usp=header',
  tataLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHSZHxSLAx45acXcJWDXhZ886y8xiautY3N4LlKXgJLDBsesHdNLaEwyMY_F40Fh8fq-S4S-nVuhOrGJvR0Ouv9wwWYVYbR-vceu8jEEeHz7J2TYsXqYdlqf1JX0jl54dAQ3aj4TUw5YzhRk6pkXM8yhmd9ZE6OWmY7WRXCSIIWe5Cp1CKJob68DTLvcEXJCF1T0uGVj9WG7djBEx5LeihvyY0jPVMKg9hmxq0iPwUvEtsAWHt7cAJ0j-g3NtfB92z234',
  tataLogoCenteredUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABJBxrANR1UBbV50yKrkjtsVGUbv2IP3rEjigXoXxHyDr3p01w8szjMps4K2U_-NcjHxluVm1_HITLa8GW6zCrJtdSA3MSMLQqESY9px2vUu-SoY_Vz0nEi3Io--cso__kyUqCoCH4gr6FsLDyfDm8WjoYVstFXV8vHeqqTDTkJUZ_1lfycEBurYFVV4vFbzjlYuTHS_wiiY5tWkUc4ClLUzqKMksiiWmowdzCMNY2i60YmRm5vaf5IOi4zbkkTNaPuPc',
  heroTruckImgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-VV3Tm_s__7oo6rZMKnjEzdC2fJ4LOXX9E09sGF41xd0XvVby_5WTwP_E-QSRwvd6vsr3QAEF2CBLsBgdcqLLY_Rm7c8cGLaMQdte8Fg-J_42YmcvptorMDi8258jx9Tyfe-8shHmUEQfMYqLXhzpz3v6cJ7egtQWUti85m-00jfXVbktPHZgYXAYEklc3kn7loc1vVQ2vhIkQjPAQ1-fHmr3F1kIjGo8e9I8glq601gcpqq7JZI58w',
  heroPatternImgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvOTGU3wYQ7wz_jLTfM6gPA2FGQb7LshbZxEUF5cJsNjUxDKtSvQQAHT_xq2PHGPAyt1sc8VYXaV_pwyFTDBNQ4coMhjKa5G-WGf9rmHwlw90BQA7gul99p1Adm3_XgnUqR4S3fJIGnDv3ty5E8oSQdMSrieT8u1Sik744WNw7nZ_GSVRwTRI2l8eZvkHOlDCCSY1qhUqMEPUElmZe1bhcWxOh5dr8HCPk77yHylEA6OTySdKVp2WB9kC7XURBA4m2lY0',
};

export const SERVICES: ServicePortfolio[] = [
  {
    id: 'basic-service',
    titleEn: 'Basic Service',
    titleHi: 'बेसिक सर्विस',
    tagEn: 'Essential Fleet Maintenance',
    tagHi: 'आवश्यक फ्लीट रखरखाव',
    descriptionEn: 'Essential preventive maintenance designed to keep your commercial vehicles compliant and roadworthy. Includes fluid checks, filter replacements, and a comprehensive safety inspection.',
    descriptionHi: 'आपके वाणिज्यिक वाहनों को अनुपालक और सड़क के योग्य रखने के लिए डिज़ाइन किया गया आवश्यक निवारक रखरखाव। इसमें द्रव जांच, फिल्टर प्रतिस्थापन और एक व्यापक सुरक्षा निरीक्षण शामिल है।',
    featuresEn: [
      'Engine Oil & Filter Change',
      'Brake System Inspection',
      'Greasing & Chassis Lubrication',
      'Laptop-based Diagnostics',
      'Authentic Sealed Pack DEF Refill',
      'Battery & Electrical Check'
    ],
    featuresHi: [
      'इंजन ऑयल और फिल्टर बदलें',
      'ब्रेक सिस्टम निरीक्षण',
      'ग्रीसिंग और चेसिस स्नेहन',
      'लैपटॉप आधारित डायग्नोस्टिक्स',
      'असली सीलबंद पैक डीईएफ रिफिल',
      'बैटरी और इलेक्ट्रिकल जांच'
    ],
    recommendedForEn: 'Regular scheduled maintenance every 10,000–15,000 km for trucks and buses.',
    recommendedForHi: 'ट्रकों और बसों के लिए हर 10,000-15,000 किमी पर नियमित निर्धारित रखरखाव।'
  },
  {
    id: 'advance-service',
    titleEn: 'Advance Service',
    titleHi: 'एडवांस सर्विस',
    tagEn: 'Comprehensive Heavy-Duty Overhaul',
    tagHi: 'व्यापक हैवी-ड्यूटी ओवरहाल',
    descriptionEn: 'Deep mechanical and electronic diagnostic service for Tata commercial vehicles. Tailored for heavy-duty long-haul fleets to prevent breakdowns and optimize fuel efficiency.',
    descriptionHi: 'टाटा वाणिज्यिक वाहनों के लिए गहरा यांत्रिक और इलेक्ट्रॉनिक नैदानिक सेवा। ब्रेकडाउन को रोकने और ईंधन दक्षता को अनुकूलित करने के लिए लंबी दूरी के भारी बेड़ों के लिए विशेष रूप से तैयार।',
    featuresEn: [
      'Full ECU Diagnostics & Fault Code Clearing',
      'Transmission & Clutch Tuning',
      'Fuel Injector & Sensor Calibration',
      'Cooling System & Radiator Flush',
      'Wheel Alignment & Suspension Tuning',
      'On-site Surveillance Repair Support'
    ],
    featuresHi: [
      'पूर्ण ईसीयू डायग्नोस्टिक्स और फॉल्ट कोड क्लियरिंग',
      'ट्रांसमिशन और क्लच ट्यूनिंग',
      'ईंधन इनजैक्टर और सेंसर अंशांकन',
      'कूलिंग सिस्टम और रेडिएटर फ्लश',
      'व्हील अलाइनमेंट और सस्पेंशन ट्यूनिंग',
      'ऑन-साइट निगरानी मरम्मत सहायता'
    ],
    recommendedForEn: 'Recommended for major milestone servicing or diagnostic troubleshooting before long trips.',
    recommendedForHi: 'प्रमुख माइलस्टोन सर्विसिंग या लंबी यात्राओं से पहले डायग्नोस्टिक समस्या निवारण के लिए अनुशंसित।'
  },
  {
    id: 'doorstep-service',
    titleEn: 'Doorstep Fleet Service',
    titleHi: 'डोरस्टेप फ्लीट सर्विस',
    tagEn: 'Service at Your Depot or Location',
    tagHi: 'आपके डिपो या स्थान पर सेवा',
    descriptionEn: 'KSS Doorstep Fleet Care brings professional Tata bus and truck servicing directly to your location in Kanpur & Unnao. Eliminates towing costs, downtime, and workshop trips.',
    descriptionHi: 'केएसएस डोरस्टेप फ्लीट केयर सीधे कानपुर और उन्नाव में आपके स्थान पर पेशेवर टाटा बस और ट्रक सर्विसिंग लाता है। टोइंग लागत, डाउनटाइम और वर्कशॉप यात्राओं को समाप्त करता है।',
    featuresEn: [
      'Mobile Service Van with Laptop Diagnostics',
      'Certified Tata Motors Trained Technicians',
      '100% Genuine Tata Spare Parts & In-house Kits',
      'Authentic Sealed Pack DEF Delivery',
      'Transparent Software Invoicing on Spot',
      'Pan-India Digital Maintenance Records'
    ],
    featuresHi: [
      'लैपटॉप डायग्नोस्टिक्स के साथ मोबाइल सर्विस वैन',
      'प्रमाणित टाटा मोटर्स प्रशिक्षित तकनीशियन',
      '100% असली टाटा स्पेयर पार्ट्स और इन-हाउस किट',
      'प्रामाणिक सीलबंद पैक डीईएफ डिलीवरी',
      'मौके पर पारदर्शी सॉफ्टवेयर चालान',
      'अखिल भारतीय डिजिटल रखरखाव रिकॉर्ड'
    ],
    recommendedForEn: 'Ideal for fleet operators, bus depots, logistics hubs, and emergency breakdown locations.',
    recommendedForHi: 'फ्लीट ऑपरेटरों, बस डिपो, लॉजिस्टिक्स हब और आपातकालीन ब्रेकडाउन स्थानों के लिए आदर्श।'
  }
];

export const WHY_CHOOSE_US: WhyChooseUsCard[] = [
  {
    id: 'surveillance',
    icon: 'visibility',
    titleEn: 'On-Site Surveillance',
    titleHi: 'ऑन-साइट निगरानी',
    descriptionEn: 'All Service will be done on client’s premises under their direct surveillance for maximum trust.',
    descriptionHi: 'अधिकतम विश्वास के लिए सभी सर्विस क्लाइंट के परिसर में उनकी प्रत्यक्ष निगरानी में की जाएगी।'
  },
  {
    id: 'service-kits',
    icon: 'build_circle',
    titleEn: 'Service Kits',
    titleHi: 'सर्विस किट्स',
    descriptionEn: 'We provide specialized in-house service kits tailored for Tata commercial vehicle models.',
    descriptionHi: 'हम टाटा वाणिज्यिक वाहन मॉडलों के लिए विशेष इन-हाउस सर्विस किट प्रदान करते हैं।'
  },
  {
    id: 'genuine-parts',
    icon: 'settings',
    titleEn: 'Genuine Parts',
    titleHi: 'असली पार्ट्स',
    descriptionEn: 'We use only genuine spare parts to ensure quality, reliability, and vehicle performance for faster service.',
    descriptionHi: 'तेज सर्विस के लिए गुणवत्ता, विश्वसनीयता और वाहन के प्रदर्शन को सुनिश्चित करने के लिए हम केवल असली स्पेयर पार्ट्स का उपयोग करते हैं।'
  },
  {
    id: 'transparent-invoicing',
    icon: 'receipt_long',
    titleEn: 'Transparent Invoicing',
    titleHi: 'पारदर्शी चालान',
    descriptionEn: 'All Invoices are generated through our TATA authorised service management software for complete transparency.',
    descriptionHi: 'पूर्ण पारदर्शिता के लिए हमारे टाटा अधिकृत सर्विस प्रबंधन सॉफ्टवेयर के माध्यम से सभी चालान उत्पन्न किए जाते हैं।'
  },
  {
    id: 'digital-records',
    icon: 'history',
    titleEn: 'Digital Records',
    titleHi: 'डिजिटल रिकॉर्ड',
    descriptionEn: 'Every Service Record is maintained in our system for easy Pan-India future reference.',
    descriptionHi: 'आसान अखिल भारतीय भविष्य के संदर्भ के लिए हमारे सिस्टम में हर सर्विस रिकॉर्ड बनाए रखा जाता है।'
  },
  {
    id: 'warranty-service',
    icon: 'verified',
    titleEn: 'Warranty Service',
    titleHi: 'वारंटी सर्विस',
    descriptionEn: 'Warranty-related services are available as per TATA’s guidelines and standards.',
    descriptionHi: 'वारंटी से संबंधित सेवाएं टाटा के दिशानिर्देशों के अनुसार उपलब्ध हैं।'
  },
  {
    id: 'trained-technicians',
    icon: 'engineering',
    titleEn: 'Trained Technicians',
    titleHi: 'प्रशिक्षित तकनीशियन',
    descriptionEn: 'Vehicles are serviced by TATA MOTORS experienced and professionally trained technicians.',
    descriptionHi: 'वाहनों की सर्विस टाटा मोटर्स के अनुभवी और पेशेवर रूप से प्रशिक्षित तकनीशियनों द्वारा की जाती है।'
  },
  {
    id: 'authentic-def',
    icon: 'local_gas_station',
    titleEn: 'Authentic DEF',
    titleHi: 'असली डीईएफ',
    descriptionEn: 'We use only sealed pack DEF (Diesel Exhaust Fluid) packs to ensure quality and authenticity.',
    descriptionHi: 'हम गुणवत्ता और प्रामाणिकता सुनिश्चित करने के लिए केवल सीलबंद डीईएफ (डीजल एग्जॉस्ट फ्लूइड) पैक का उपयोग करते हैं।'
  },
  {
    id: 'advanced-diagnostics',
    icon: 'laptop_mac',
    titleEn: 'Advanced Diagnostics',
    titleHi: 'उन्नत डायग्नोस्टिक्स',
    descriptionEn: 'We provide advance LAPTOP BASED DIAGNOSTICS tools to identify issues accurately.',
    descriptionHi: 'हम समस्याओं को सटीक रूप से पहचानने के लिए उन्नत (लैपटॉप आधारित डायग्नोस्टिक्स) टूल प्रदान करते हैं।'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'school-bus-1',
    url: tataSchoolBus2Img,
    titleEn: 'School Bus Fleet Maintenance & Doorstep Inspection',
    titleHi: 'स्कूल बस फ़्लीट रखरखाव और डोरस्टेप निरीक्षण',
    categoryEn: 'School Bus Fleet Maintenance',
    categoryHi: 'स्कूल बस फ़्लीट रखरखाव',
    colSpan: 'md:col-span-8'
  },
  {
    id: 'school-bus-2',
    url: tataSchoolBus1Img,
    titleEn: 'Tata Starbus School Bus Engine & Brake Diagnostics',
    titleHi: 'टाटा स्टारबस स्कूल बस इंजन और ब्रेक डायग्नोस्टिक्स',
    categoryEn: 'Authorised School Fleet Care',
    categoryHi: 'अधिकृत स्कूल फ़्लीट केयर',
    colSpan: 'md:col-span-4'
  },
  {
    id: '1',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqiP6qqleywwIFfB3iWAJHFipzMLRUMs8eX4NMKbaljdpB_ugV-WYWbLjOYmU6LS7D4x4jMUU7Ou6mFIsBZepF8PlOtniu3mew-kV_Nkp-1mxBnX5JbEG8dx4fnqSRBBURZiMTvnqZRtFym5SyAoV0mv3MUIDVyXGCMsuEDYmrDgy_Ch-nXtd08D14KbhsgrBjm61Tm9OKDC22lioUA5R6qgxh_wurFmQDqhjzmglWvbs4lZOv9kUWQK83lOlEa1hII9o',
    titleEn: 'Tata Commercial Vehicles Fleet',
    titleHi: 'टाटा वाणिज्यिक वाहन बेड़ा',
    categoryEn: 'Authorised Workshop',
    categoryHi: 'अधिकृत वर्कशॉप',
    colSpan: 'md:col-span-4'
  },
  {
    id: '2',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQlwvY0gVgm0amDZQHa3n0-oZb9q870vrY2b67QjfvsRUM4r-A8Cp8_bTW2qn3fFnCSb0k52POEGR8KkGcbAlq4w5-I945lnNKXb6SA0VR0yy-so09o6xAUt723V7uexc9sWR3vZ7QnpefN38Qt-brYOvyWZAO0S7xh799MzgcxnfT71xKh5uhcq7LVBthmR__klNmbssGp5_eobAd2DOJ7F40ArFf6IJpLkui3DgFFG4jiiw5Q1u89ZGyppQTB8l-3d0',
    titleEn: 'On-Site Precision Heavy Duty Maintenance',
    titleHi: 'ऑन-साइट परिशुद्धता भारी शुल्क रखरखाव',
    categoryEn: 'Doorstep Service',
    categoryHi: 'डोरस्टेप सर्विस',
    colSpan: 'md:col-span-8'
  },
  {
    id: '3',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5oRHP9ZUaGPEN1WSB2RmiIMx7sxqoGKg79xHdEIsqswFAoY_L-CenT8VmZjuYpYYEtkSTZRTVkH_CbX0Ra0-XSV8LbU1qBXq8lvrL574M8JmQLT5OhBDXwlNEHH_OmnjPV5Bto4ExizDI_KyG_vRsOjqltdjvIUJGbyOXDaYcoDLIrdzoiP3vb2iZBJinztkQrNZl5yeGeDSU73rRohGlwZatPA54-69TXCg_CHxb7zzwF6-V95vHizPGFHZ0ika8vs',
    titleEn: 'Engine Diagnostics & Maintenance',
    titleHi: 'इंजन डायग्नोस्टिक्स और रखरखाव',
    categoryEn: 'Mechanical Care',
    categoryHi: 'यांत्रिक देखभाल',
    colSpan: 'md:col-span-4'
  },
  {
    id: '4',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuth8NZoMvta2taMA09Zi8361xPc0LYkKTH2TiR7rXivN8fjs0X6v0-VnxTrYV_SXSJ2KkzvDiDBvXAek-Lp0mGQsHE1DBFeTefpC1ofs9FDgz6nk3urNHkTIPNh4KsNNXLGvRpXoehv1-GKoxRd0yUBVFyw9ySzeVaYCiDNwD6V9qsOfcYWrMLnaoGL9gP41HAZUL94HzxcWNgF6Ruh2L0KbmzuKCLzoewhB77w0rNCVMg75BUCllcuhXrRt55WE0A6A',
    titleEn: 'Digital Fleet Tracking & ECU Laptop Testing',
    titleHi: 'डिजिटल फ्लीट ट्रैकिंग और ईसीयू लैपटॉप टेस्टिंग',
    categoryEn: 'Laptop Diagnostics',
    categoryHi: 'लैपटॉप डायग्नोस्टिक्स',
    colSpan: 'md:col-span-4'
  },
  {
    id: '5',
    url: tataTruckInspectionImg,
    titleEn: 'Headlight & Front Bumper Assembly Inspection',
    titleHi: 'हेडलाइट और फ्रंट बम्पर असेंबली निरीक्षण',
    categoryEn: 'Certified Technician',
    categoryHi: 'प्रमाणित तकनीशियन',
    colSpan: 'md:col-span-4'
  },
  {
    id: '6',
    url: tataFleetYardImg,
    titleEn: 'Tata Heavy Tipper Trucks Lineup at Fleet Yard',
    titleHi: 'फ्लीट यार्ड में टाटा हैवी टिपर ट्रकों की कतार',
    categoryEn: 'Depot Fleet Operations',
    categoryHi: 'डिपो फ्लीट ऑपरेशंस',
    colSpan: 'md:col-span-8'
  },
  {
    id: '7',
    url: tataCabinRepairImg,
    titleEn: 'Tilted Cabin Wiring & Dashboard Maintenance',
    titleHi: 'टिल्टेड केबिन वायरिंग और डैशबोर्ड रखरखाव',
    categoryEn: 'Genuine Tata Parts',
    categoryHi: 'असली टाटा स्पेयर पार्ट्स',
    colSpan: 'md:col-span-4'
  },
  {
    id: '8',
    url: tataMobileServiceImg,
    titleEn: 'Doorstep Mobile Breakdown Response Van',
    titleHi: 'डोरस्टेप मोबाइल ब्रेकडाउन रिस्पॉन्स वैन',
    categoryEn: 'Mobile Support Unit',
    categoryHi: 'मोबाइल सपोर्ट यूनिट',
    colSpan: 'md:col-span-8'
  }
];
