export interface AdminUser {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  avatar: string;
  lastLogin: string;
}

export interface SiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  logo: string;
  logoUrl?: string;
  favicon: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  whatsappNumber: string;
  mainOffice: string;
  branches: string[];
  businessHours: {
    weekday: string;
    saturday: string;
    sunday: string;
  };
  socialLinks: {
    facebook: string;
    whatsapp: string;
    linkedin: string;
    youtube: string;
  };
  mapEmbedUrl: string;
  googleAnalyticsId?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  mainImage: string;
  gallery: string[];
  icon: string;
  features: string[];
  applications: { title: string; desc: string }[];
  process: { step: number; title: string; desc: string }[];
  equipment: string[];
  deliverables: string[];
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  clientName?: string;
  date: string;
  coverImage: string;
  gallery: string[];
  shortDescription: string;
  detailedDescription: string;
  specs: { label: string; value: string }[];
  equipmentUsed: string[];
  deliverables: string[];
  featured: boolean;
  published: boolean;
  order: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  position: string;
  company: string;
  location: string;
  rating: number;
  content: string;
  avatar: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  credentials: string;
  bio: string;
  photo: string;
  email: string;
  phone?: string;
  order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  service?: string;
  message: string;
  status: "new" | "in_progress" | "contacted" | "completed" | "archived";
  notes?: string;
  createdAt: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  projectLocation: string;
  projectType: string;
  estimatedArea?: string;
  preferredContact: "phone" | "email" | "whatsapp";
  timeline?: string;
  message: string;
  fileAttachment?: string;
  status: "new" | "in_progress" | "contacted" | "completed" | "archived";
  notes?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  url: string;
  filename: string;
  title: string;
  altText: string;
  tag: string;
  fileSize?: string;
  createdAt: string;
}

export interface SEOSettings {
  global: {
    siteTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
    canonicalUrl: string;
  };
  pages: Record<string, { title: string; description: string; keywords?: string; ogImage?: string }>;
}

export interface HomeContent {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    bgImage: string;
    featuredImage: string;
  };
  stats: { id: string; value: string; label: string; description: string }[];
  aboutPreview: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    image: string;
    experienceYears: string;
    bullets: string[];
  };
  whyChooseUs: { id: string; title: string; description: string; icon: string; image: string }[];
  process: { step: string; title: string; description: string }[];
  ctaSection: {
    title: string;
    subtitle: string;
    buttonText: string;
    buttonLink: string;
    phoneText: string;
  };
  sectionVisibility: Record<string, boolean>;
}

export interface AboutContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  mission: string;
  vision: string;
  values: { title: string; desc: string; icon: string }[];
  story: string;
  storyImage?: string;
  storyParagraphs: string[];
  certifications: string[];
  equipmentArsenal: { name: string; type: string; accuracy: string; desc: string }[];
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  isExternal: boolean;
  order: number;
  visible: boolean;
  children?: { label: string; href: string }[];
}
