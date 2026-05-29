import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  label: string;
  to: string;
};

export type Metric = {
  value: string;
  suffix?: string;
  label: string;
  description?: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

export type Office = {
  city: string;
  detail: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type IconContent = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Sector = {
  icon: LucideIcon;
  name: string;
  description: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type LeadershipMember = {
  name: string;
  role: string;
  initials: string;
  bio: string;
};

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
};

export type ProjectCategory = 'residencial' | 'comercial' | 'industrial' | 'especial';

export type ProjectOutcome = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  badge: string;
  location: string;
  area: string;
  duration: string;
  service: string;
  summary: string;
  intro: string;
  description: [string, string];
  challenge: string;
  solution: string;
  result: string;
  scope: string[];
  outcomes: ProjectOutcome[];
  heroImage: string;
  cardImage: string;
  gallery: string[];
  featured: boolean;
};

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: string;
};
