export interface ServiceItem {
  id: string;
  name: string;
  category: 'hair' | 'nails' | 'makeup' | 'grooming';
  description: string;
  priceEstimate: string;
  duration: string;
  popular?: boolean;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  avatar: string;
}

export interface ClientReview {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  avatarLetter: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'nails' | 'makeup' | 'skin';
  image: string;
  description: string;
}
