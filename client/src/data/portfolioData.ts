import type { PortfolioProject } from '../types';

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'business-corporate-website',
    title: 'Apex Advisory Group',
    category: 'Websites',
    badge: 'Demo Project',
    tagline: 'Modern Corporate Presence with Dynamic Services Showcase & Lead Engine',
    description:
      'A sleek, high-conversion corporate website designed for modern consulting and advisory firms. Features interactive service calculators, team profiles, dynamic case studies, and integrated inquiry booking.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React.js', 'Tailwind CSS', 'Vite', 'Lucide Icons', 'Responsive Grid'],
    keyFeatures: [
      'Interactive Consultation Calculator & Booking Funnel',
      'Glassmorphic Case Study Showcase with Filterable Categories',
      'Zero-Layout-Shift Responsive Typography & Mobile Drawer',
      'Sub-second page load times with optimized asset bundling',
    ],
    demoMetrics: [
      { label: 'PageSpeed Score', value: '99/100' },
      { label: 'Load Time', value: '< 0.6s' },
      { label: 'Design System', value: 'Tailwind 4.0' },
    ],
  },
  {
    id: 'ecommerce-store',
    title: 'NovaPulse Lifestyle & Goods',
    category: 'E-Commerce',
    badge: 'Demo Project',
    tagline: 'Next-Gen E-Commerce Storefront with Instant Cart & Payment Integration',
    description:
      'A full-featured online retail storefront built for smooth checkout experiences. Includes product attribute filtering, dynamic cart drawer, mock payment checkout with Stripe elements, and order tracking.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React.js', 'Node.js', 'Tailwind CSS', 'Stripe API Mock', 'REST API'],
    keyFeatures: [
      'Instant Search with Realtime Category and Price Filtering',
      'Slide-over Shopping Cart with Live Subtotal and Taxes',
      'Multi-currency and Promo Code Discount Engine',
      'Optimized Product Grid with Responsive Micro-animations',
    ],
    demoMetrics: [
      { label: 'Cart Checkout Steps', value: '2 Steps' },
      { label: 'Mobile Optimized', value: '100%' },
      { label: 'Inventory Sync', value: 'Realtime' },
    ],
  },
  {
    id: 'student-management-dashboard',
    title: 'EduCore Academic Portal',
    category: 'Dashboards',
    badge: 'Demo Project',
    tagline: 'Role-Based Student & Faculty Administrative Management Dashboard',
    description:
      'An intuitive administrative web portal for educational institutions. Provides student enrollment tracking, course scheduling, gradebook analytics, and automated attendance reporting.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React.js', 'Chart.js / SVG Data', 'Express.js', 'PostgreSQL Schema', 'JWT Auth'],
    keyFeatures: [
      'Role-based permissions (Administrator, Faculty, Student)',
      'Visual performance analytics and GPA distribution charts',
      'Bulk student data CSV import and export modules',
      'Dark/Light UI workspace with responsive side navigation',
    ],
    demoMetrics: [
      { label: 'Active Modules', value: '12 Systems' },
      { label: 'Report Generation', value: 'Instant' },
      { label: 'Data Security', value: 'Role-Gated' },
    ],
  },
  {
    id: 'restaurant-website',
    title: 'Bistro Lumina & Table Engine',
    category: 'Websites',
    badge: 'Demo Project',
    tagline: 'Culinary Brand Experience with Interactive Menu & Table Reservations',
    description:
      'A digital showcase for a premium dining venue. Highlights seasonal culinary menus with dietary filters, chef profiles, interactive reservation booking, and direct location navigation.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React.js', 'Tailwind CSS', 'WhatsApp Link API', 'Google Maps Embed'],
    keyFeatures: [
      'Categorized Visual Menu with allergen and dietary badges',
      'Table Reservation Form with SMS/Email confirmation flow',
      'Direct WhatsApp order and table inquiry connection',
      'Optimized high-resolution culinary photography layout',
    ],
    demoMetrics: [
      { label: 'Booking Friction', value: 'Minimal' },
      { label: 'Image Compression', value: 'WebP Ready' },
      { label: 'SEO Rating', value: 'A+' },
    ],
  },
  {
    id: 'cloud-deployment-demo',
    title: 'HA Docker & Nginx Cluster',
    category: 'Infrastructure',
    badge: 'Demo Project',
    tagline: 'Production-Grade High-Availability Linux & Docker Server Blueprint',
    description:
      'An infrastructure demo exhibiting our server deployment patterns. Demonstrates Nginx reverse proxy load-balancing across multi-container web apps, automated SSL renewal, and resource telemetry.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Docker', 'Nginx', 'Ubuntu Linux', 'Let\'s Encrypt', 'Bash Scripting'],
    keyFeatures: [
      'Multi-container Docker Compose architecture with health checks',
      'Automated Let\'s Encrypt SSL provisioning and renewal cron',
      'UFW Firewall configuration and SSH key-only security hardening',
      'Server resource monitoring scripts with log rotation',
    ],
    demoMetrics: [
      { label: 'Uptime Target', value: '99.9%' },
      { label: 'SSL Grade', value: 'A+ (SSL Labs)' },
      { label: 'Isolation', value: 'Docker Containerized' },
    ],
  },
  {
    id: 'custom-web-application',
    title: 'FlowSync Operations Hub',
    category: 'Web Applications',
    badge: 'Architecture Prototype',
    tagline: 'Modular Business Workflow Automation & Task Management Application',
    description:
      'An architecture prototype demonstrating how custom software replaces fragmented spreadsheets with unified real-time workflow tracking, automated reminders, and team activity audit logs.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React.js', 'TypeScript', 'Node.js', 'SQLite/Postgres', 'Tailwind CSS'],
    keyFeatures: [
      'Drag-and-drop workflow status boards and milestone trackers',
      'Automated email dispatch for status triggers and reminders',
      'Audit log tracking user actions and timestamped changes',
      'Flexible data schemas adaptable to specific company operations',
    ],
    demoMetrics: [
      { label: 'Prototype Status', value: 'Ready to Deploy' },
      { label: 'API Architecture', value: 'RESTful' },
      { label: 'Sync Speed', value: '< 100ms' },
    ],
  },
];
