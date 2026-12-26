export interface ServiceEntry {
  id: string;
  title: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface ProjectPhoto {
  id: string;
  title: string;
  category: string;
  image: string;
  tall?: boolean;
}

export const BUSINESS_INFO = {
  name: "Premier Lawn and Landscape",
  phoneDisplay: "1 270-792-2591",
  phoneHref: "tel:12707922591",
  rating: "5.0",
  reviewCount: 15,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceEntry[] = [
  {
    id: "lawn-mowing",
    title: "Lawn Mowing & Maintenance",
    description:
      "Keep lawns neat, healthy, and professionally maintained.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "landscape-design",
    title: "Landscape Design",
    description:
      "Improve outdoor spaces with thoughtful landscaping and design solutions.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "mulching",
    title: "Mulching",
    description:
      "Refresh landscape beds and improve the appearance of your property.",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "grass-seeding",
    title: "Grass Seeding",
    description:
      "Promote healthier, fuller lawns through professional grass seeding.",
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sod-installation",
    title: "Sod Installation",
    description:
      "Transform outdoor spaces with fresh, professionally installed sod.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "weed-control",
    title: "Weed Control",
    description:
      "Help maintain cleaner, healthier-looking lawns and landscape beds.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "seasonal-cleanups",
    title: "Seasonal Cleanups",
    description:
      "Keep properties tidy with seasonal landscaping and debris removal.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hardscaping",
    title: "Hardscaping",
    description:
      "Enhance outdoor areas with attractive and functional hardscape features.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "snow-ice",
    title: "Snow & Ice Management",
    description:
      "Help keep properties accessible and safer during winter weather.",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=80",
  },
];

export const PROJECT_PHOTOS: ProjectPhoto[] = [
  {
    id: "p1",
    title: "Beautiful Residential Lawns",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "p2",
    title: "Freshly Installed Sod",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p3",
    title: "Mulched Landscape Beds",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p4",
    title: "Garden Transformations",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "p5",
    title: "Hardscape Projects",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p6",
    title: "Seasonal Property Maintenance",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Reliable Scheduling",
    description: "Dependable service and consistent property care.",
  },
  {
    title: "Attention to Detail",
    description: "Professional finishing touches on every project.",
  },
  {
    title: "Residential & Commercial",
    description: "Solutions for different property requirements.",
  },
  {
    title: "Complete Outdoor Solutions",
    description: "Multiple services under one trusted company.",
  },
];