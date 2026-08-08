export type Language = 'en' | 'hi';

export type PageView = 'home' | 'about' | 'connect';

export interface ServicePortfolio {
  id: string;
  titleEn: string;
  titleHi: string;
  tagEn: string;
  tagHi: string;
  descriptionEn: string;
  descriptionHi: string;
  featuresEn: string[];
  featuresHi: string[];
  recommendedForEn: string;
  recommendedForHi: string;
}

export interface WhyChooseUsCard {
  id: string;
  icon: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  titleEn: string;
  titleHi: string;
  categoryEn: string;
  categoryHi: string;
  colSpan?: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehicleNumber: string;
  serviceType: string;
  preferredDate: string;
  location: string;
  notes: string;
}
