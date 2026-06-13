import { ServiceItem, ClientReview, Stylist, GalleryItem } from './types';

// The images we generated using the AI tool
export const GRAPHICS = {
  vibe: '/src/assets/images/smart_salon_vibe_1781330938104.jpg',
  hair: '/src/assets/images/hair_transformation_1781330951122.jpg',
  nails: '/src/assets/images/nail_bar_art_1781330967174.jpg',
};

export const SERVICES: ServiceItem[] = [
  // Hair Category
  {
    id: 'hair-1',
    name: 'Balayage Smart-Melting',
    category: 'hair',
    description: 'Custom sun-kissed hand-painted highlights tailored to your facial structure and hair flow. Highly organic growth.',
    priceEstimate: '₹4,499+',
    duration: '180 mins',
    popular: true,
  },
  {
    id: 'hair-2',
    name: 'Seamless Ombre & Styling',
    category: 'hair',
    description: 'Vibrant, perfectly transitioned gradient colors from roots to ends, deep-conditioned and styled to perfection.',
    priceEstimate: '₹4,999+',
    duration: '150 mins',
  },
  {
    id: 'hair-3',
    name: 'Brazilian Keratin Infusion',
    category: 'hair',
    description: 'Protein smoothing treatment that locks out humidity, eliminates frizz, and adds high-gloss radiance.',
    priceEstimate: '₹3,999+',
    duration: '120 mins',
    popular: true,
  },
  {
    id: 'hair-4',
    name: 'Suraj’s Signature Precision Cut',
    category: 'hair',
    description: 'Bespoke, high-end cut engineered by our expert Suraj, complete with relaxing hair bath and blow-dry style.',
    priceEstimate: '₹799+',
    duration: '45 mins',
  },

  // Nails Category
  {
    id: 'nail-1',
    name: 'Luxury Acrylic Sculpting & Extensions',
    category: 'nails',
    description: 'Custom molded extensions tailored for length, shape, and extreme durability using state-of-the-art materials.',
    priceEstimate: '₹1,499+',
    duration: '75 mins',
    popular: true,
  },
  {
    id: 'nail-2',
    name: 'High-Art Handpainted Gel Gelish',
    category: 'nails',
    description: 'Bespoke nail art ranging from minimal geometric designs to intricate line work and abstract metallic styles.',
    priceEstimate: '₹899+',
    duration: '50 mins',
  },
  {
    id: 'nail-3',
    name: 'Signature Smart Gel Overlay',
    category: 'nails',
    description: 'Strong gel overlay on your natural nails to promote growth and prevent chipping, finished with premium colors.',
    priceEstimate: '₹999+',
    duration: '40 mins',
  },

  // Makeup Category
  {
    id: 'makeup-1',
    name: 'Full High-Glam Bridal Experience',
    category: 'makeup',
    description: 'Complete high-definition wedding beauty including trial, skin prepping, false lashes, and absolute wear lock.',
    priceEstimate: '₹11,999+',
    duration: '180 mins',
    popular: true,
  },
  {
    id: 'makeup-2',
    name: 'Sangeet & Party Glam Prep',
    category: 'makeup',
    description: 'Lightweight but luminous HD makeup perfect for cocktail parties, dynamic lighting, and photography.',
    priceEstimate: '₹3,499+',
    duration: '75 mins',
  },
  {
    id: 'makeup-3',
    name: 'Editorial High-Fashion Look',
    category: 'makeup',
    description: 'Daring, artistic, or ultra-modern creative makeup for special portfolio shoots or grand occasions.',
    priceEstimate: '₹4,499+',
    duration: '90 mins',
  },

  // Skin & Grooming Category
  {
    id: 'glow-1',
    name: 'Smart Unisex HydraFresh Glow Facial',
    category: 'grooming',
    description: 'Multi-step skin rejuvenation infusing medical-grade serums, deep exfoliation, and a cool hydro-soothing mask.',
    priceEstimate: '₹2,499+',
    duration: '60 mins',
    popular: true,
  },
  {
    id: 'glow-2',
    name: 'Ultra-Smoothing Shaving & Beard Ritual',
    category: 'grooming',
    description: 'Premium hot towel preparation, essential oil skin priming, precise styling, and cool mint pore refinement.',
    priceEstimate: '₹499+',
    duration: '35 mins',
  },
  {
    id: 'glow-3',
    name: 'Active Charcoal Detox Skin Ritual',
    category: 'grooming',
    description: 'Thorough skin purification that pulls out impurities, tightens pores, and balances oil production instantly.',
    priceEstimate: '₹1,199+',
    duration: '40 mins',
  },
];

export const TEAM: Stylist[] = [
  {
    id: 'st-1',
    name: 'Suraj',
    role: 'Master Hairstylist & Color Guru',
    specialty: 'Signature Precision Cuts, Balayage Blending, Keratin Solutions',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'st-2',
    name: 'Nisha',
    role: 'Nail Extension Maven & Nail Artist',
    specialty: '3D Acrylics, Gel Inlays, Chrome & Abstract Hand-Painting',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'st-3',
    name: 'Karan',
    role: 'Senior Bridal & Glam Makeup Artist',
    specialty: 'High-Definition Airbrush, Editorial Concepts, Contour Mastery',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
];

export const REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Ritika Sharma',
    rating: 5,
    date: '3 days ago',
    text: 'Dhanbad finally has a salon that understands global standards! Suraj worked absolute magic on my balayage hair transformation. The electric, high-energy vibes here are unreal. I feel super pampered!',
    service: 'Smart Balayage Transformation',
    avatarLetter: 'R',
  },
  {
    id: 'rev-2',
    name: 'Abhishek Jha',
    rating: 5,
    date: '1 week ago',
    text: 'Been coming to Pro Plus for 6 months. Best unisex salon in Bank More. The smart hydration facial and precise beard contouring are fantastic. Extremely high-energy, clean and professional team.',
    service: 'Facial & Beard Ritual',
    avatarLetter: 'A',
  },
  {
    id: 'rev-3',
    name: 'Priya Sen',
    rating: 5,
    date: '2 weeks ago',
    text: 'Their Nail Bar is unmatched in Jharkhand! Got beautiful pastel rose acrylic extensions with hand-painted art. They last so long and look absolutely stunning. Incredible interior aesthetic!',
    service: 'Luxury Acrylic Sculpting & Nail Art',
    avatarLetter: 'P',
  },
  {
    id: 'rev-4',
    name: 'Deepak Agrawal',
    rating: 5,
    date: '3 weeks ago',
    text: 'Unbelievable customer service and electric vibe. Located right in Shri Ram Plaza, incredibly easy to reach. I got an Ombre hair color and standard styling—100% worth every single rupee.',
    service: 'Ombre hair color & Styling',
    avatarLetter: 'D',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Precision Blonde Balayage Melt',
    category: 'hair',
    image: GRAPHICS.hair,
    description: 'Perfect hand-painted honey-blonde transition, customized styled waves by Suraj.',
  },
  {
    id: 'gal-2',
    title: 'Trendy Pastel Rose & Gold Art',
    category: 'nails',
    image: GRAPHICS.nails,
    description: 'Extravagant pink overlay acrylics featuring hand-crafted metallic outlines and soft vibes.',
  },
  {
    id: 'gal-3',
    title: 'Red Carpet Royal Bridal Look',
    category: 'makeup',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional heavy ethnic glam with flawless airbrushing and custom lashes.',
  },
  {
    id: 'gal-4',
    title: 'Liquid Platinum Hair Color transformation',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
    description: 'Daring cool-toned grey platinum transformation with bond-restoring Plex finish.',
  },
  {
    id: 'gal-5',
    title: 'Smart HydraFresh Skin Revival',
    category: 'skin',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
    description: 'Post-hydrafaical glowing dermis, highlighting pure deep pore exfoliation.',
  },
  {
    id: 'gal-6',
    title: 'Chic Matte Jade with Gem Inlays',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
    description: 'Nail Bar exclusive matte-textured extensions with custom Swarovski crystals.',
  },
];
