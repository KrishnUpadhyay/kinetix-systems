export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  iconName: string;
  features: string[];
  deliverables: string[];
  bestFor: string;
}

export interface HostingSolution {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  highlights: string[];
  recommendedWorkload: string;
  badge?: string;
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'Cloud and Deployment';
  level: string;
  description: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Websites' | 'E-Commerce' | 'Web Applications' | 'Dashboards' | 'Infrastructure';
  badge: 'Demo Project' | 'Architecture Prototype' | 'Client Concept';
  tagline: string;
  description: string;
  image: string;
  technologies: string[];
  keyFeatures: string[];
  demoMetrics?: { label: string; value: string }[];
  liveDemoUrl?: string;
}

export interface InquiryFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  honeypot?: string;
}

export interface InquirySubmissionResponse {
  success: boolean;
  referenceCode?: string;
  message?: string;
  error?: string;
  validationErrors?: Record<string, string>;
}
