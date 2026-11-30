/**
 * KINETIX Systems — Official Brand & System Configuration
 * Creative Direction: Motion + Technology + Connection
 * Tagline: "Engineering What's Next."
 */

export const kinetixConfig = {
  company: {
    name: 'KINETIX Systems',
    shortName: 'KINETIX',
    tagline: "Engineering What's Next.",
    industry: 'Digital Engineering & Infrastructure Architecture',
    businessType: 'Technology Engineering & Infrastructure Solutions',
    manifestoHeadline: 'Technology should not just work. It should move things forward.',
    manifestoBody:
      'We reject stagnant architectures, template-driven shortcuts, and fragile web deployments. KINETIX engineers digital momentum — constructing resilient software, reactive interfaces, and scalable infrastructure designed to accelerate forward-thinking enterprises.',
  },

  // Color Constants (for canvas / dynamic SVGs)
  colors: {
    midnight: '#080B14',
    navy: '#10182B',
    cyan: '#38D9FF',
    blue: '#4263FF',
    softWhite: '#F5F7FA',
    muted: '#8993A8',
  },

  // Contact Information (Configurable placeholders)
  contact: {
    email: 'contact@kinetixsystems.com',
    supportEmail: 'infra@kinetixsystems.com',
    phone: '+1 (555) 019-2834',
    displayPhone: '+1 (555) 019-2834',
    location: 'Global Engineering Operations • Remote First',
    responseCommitment: 'Direct Engineer Response within 24 Hours',
  },

  // WhatsApp Business Integration
  whatsapp: {
    phoneNumber: '15550192834',
    defaultMessage:
      "Hello KINETIX, I'm interested in engineering our next digital project and infrastructure requirements.",
  },

  // Social & Professional Profiles
  social: {
    linkedin: 'https://linkedin.com/company/kinetix-systems-official',
    github: 'https://github.com/kinetix-systems',
  },

  // API Endpoints
  api: {
    inquiriesEndpoint: '/api/inquiries',
    healthEndpoint: '/api/health',
  },

  // Complete Service Categories matching Section 5
  serviceCategories: [
    {
      id: 'digital-development',
      code: 'DEV / 01',
      title: 'Digital Development',
      tagline: 'High-throughput codebases, modern frontend frameworks, and robust business logic.',
      items: [
        'Business Website Development',
        'Custom Web Development',
        'React.js Development',
        'Node.js Development',
        'Full-Stack Applications',
        'E-Commerce Development',
        'API Development',
        'Custom Business Software',
      ],
    },
    {
      id: 'digital-experience',
      code: 'EXP / 02',
      title: 'Digital Experience',
      tagline: 'Precision interfaces, responsive interactions, and goal-directed design systems.',
      items: [
        'UI/UX Design',
        'Website Redesign',
        'Responsive Design',
        'Landing Pages',
        'Web Application Interfaces',
      ],
    },
    {
      id: 'hosting-domains',
      code: 'HOST / 03',
      title: 'Hosting & Domains',
      tagline: 'Frictionless DNS setup, verified SSL security, and low-latency hosting routing.',
      items: [
        'Domain Registration Assistance',
        'Web Hosting',
        'Business Hosting',
        'SSL Configuration',
        'DNS Management',
        'Website Migration',
        'Email Hosting Setup',
      ],
    },
    {
      id: 'server-infrastructure',
      code: 'INFRA / 04',
      title: 'Server & Infrastructure',
      tagline: 'Hardened Linux/Windows kernels, private virtual servers, and continuous monitoring.',
      items: [
        'VPS Setup',
        'Linux Server Configuration',
        'Windows Server Configuration',
        'Dedicated Server Configuration',
        'Cloud Server Deployment',
        'Server Security',
        'Server Monitoring',
        'Server Migration',
        'Server Optimization',
      ],
    },
    {
      id: 'cloud-devops',
      code: 'OPS / 05',
      title: 'Cloud & DevOps',
      tagline: 'Containerized environments, automated CI/CD pipelines, and zero-downtime shipping.',
      items: [
        'Cloud Deployment',
        'Docker',
        'CI/CD',
        'GitHub Integration',
        'Nginx Configuration',
        'Application Deployment',
        'Infrastructure Monitoring',
      ],
    },
    {
      id: 'database-solutions',
      code: 'DATA / 06',
      title: 'Database Solutions',
      tagline: 'Normalized relational schemas, disaster recovery automation, and query optimization.',
      items: [
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Database Design',
        'Database Hosting',
        'Database Migration',
        'Backup and Recovery',
      ],
    },
    {
      id: 'maintenance-support',
      code: 'SLAs / 07',
      title: 'Maintenance & Support',
      tagline: 'Proactive vulnerability patching, dependency upgrades, and technical stewardship.',
      items: [
        'Website Maintenance',
        'Security Updates',
        'Performance Optimization',
        'Bug Fixing',
        'Server Maintenance',
        'Technical Support',
      ],
    },
  ],

  // Form Dropdown Service Options
  serviceOptions: [
    'Digital Development (Web, Apps, APIs)',
    'Digital Experience (UI/UX Design)',
    'Hosting & Domains Management',
    'Server & Infrastructure (VPS, Dedicated)',
    'Cloud & DevOps (Docker, CI/CD, Nginx)',
    'Database Solutions (Postgres, MySQL, Mongo)',
    'Maintenance & Technical Support',
    'Complete Architecture Overhaul',
  ],

  // Project Budget Tiers
  budgetOptions: [
    '$1,000 – $3,000 (Targeted Capability)',
    '$3,000 – $7,500 (Full-Scale Project)',
    '$7,500 – $15,000 (Complete Platform & Infrastructure)',
    '$15,000+ (Enterprise System & Ongoing DevOps)',
    'Flexible / Scoped on Requirements',
  ],
};
