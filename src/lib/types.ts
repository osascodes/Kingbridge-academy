export type SchoolLevelSlug = "nursery" | "primary" | "secondary";

export interface AcademicLevel {
  slug: SchoolLevelSlug;
  title: string;
  subtitle: string;
  ageRange: string;
  grades: string;
  summary: string;
  curriculumFocus: string[];
  image: string;
  imageAlt: string;
  href: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  bio: string;
  image: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  aspect: "wide" | "tall" | "oval" | "circle";
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: "Campus" | "Academics" | "Student Life" | "Sports & Arts" | "Events";
  image: string;
  shape: "rounded" | "oval" | "circle" | "tall";
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: "Academics" | "Campus Life" | "Admissions" | "Sports & Arts" | "Community";
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  content: string[];
  eventMeta?: {
    dateLabel: string;
    time: string;
    venue: string;
  };
}

export interface SchoolEvent {
  id: string;
  title: string;
  day: string;
  month: string;
  time: string;
  location: string;
  category: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  parentName: string;
  relation: string;
  location: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClubActivity {
  id: string;
  name: string;
  category: "STEM & Debate" | "Arts & Culture" | "Sports & Athletics" | "Leadership & Service";
  schedule: string;
  description: string;
}

