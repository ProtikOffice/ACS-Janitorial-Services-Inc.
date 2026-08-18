export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  idealFor: string;
  badge?: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  mapsUrl: string;
  imageUrl: string;
  description: string;
  tag: string;
}

export interface WhyUsFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  facilityType: string;
  approxSqFt: string;
  frequency: string;
  serviceNeeded: string;
  notes: string;
}
