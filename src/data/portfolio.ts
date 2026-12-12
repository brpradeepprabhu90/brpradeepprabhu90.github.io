export interface MetricItem {
  label: string;
  value: string;
}

export interface ExpertiseGroup {
  category: string;
  accent: 'cyan' | 'emerald';
  skills: string[];
}

export interface RoleEntry {
  title: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CompanyExperience {
  company: string;
  duration?: string;
  roles: RoleEntry[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  badge?: string;
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
}

export const portfolioData = {
  profile: {
    name: 'Pradeep Prabhu Bellikoth Ramesh',
    shortName: 'PRADEEP PRABHU',
    monogram: 'PP',
    role: 'Lead Software Engineer & AI Researcher',
    topBadge: 'LEAD SOFTWARE ENGINEER @ PUBLIX • MS AI @ CU BOULDER',
    eyebrow: 'LEAD SOFTWARE ENGINEER & AI RESEARCHER',
    summary:
      '16+ years architecting scalable enterprise systems and human-centered AI. Specializing in high-availability cloud architecture, distributed microservices, and applied machine learning research.',
    location: 'Zephyrhills, FL, USA',
    fullLocation: 'Zephyrhills, Florida, USA',
    email: 'brpradeepprabhu90@gmail.com',
    linkedinUrl:
      'https://www.linkedin.com/in/pradeep-prabhu-bellikoth-ramesh-12a65a56',
    githubUrl: 'https://github.com/brpradeepprabhu90',
  },

  metrics: [
    { value: '16+ Yrs', label: 'Experience' },
    { value: 'CKAD', label: 'Certified' },
    { value: '2', label: 'Research Publications' },
    { value: 'Enterprise', label: 'Scale' },
  ] as MetricItem[],

  coreExpertise: [
    {
      category: 'Cloud & DevOps',
      accent: 'cyan',
      skills: ['Kubernetes', 'Docker', 'Microservices'],
    },
    {
      category: 'Backend & Full-Stack',
      accent: 'emerald',
      skills: ['Python', '.NET Core', 'Go / Golang', 'React', 'Angular', 'MEAN / MERN'],
    },
    {
      category: 'AI & Leadership',
      accent: 'cyan',
      skills: ['Applied ML', 'Data Visualization', 'IT & Tech Leadership'],
    },
  ] as ExpertiseGroup[],

  experience: [
    {
      company: 'Publix Super Markets',
      duration: '3 yrs 6 mos',
      roles: [
        {
          title: 'Lead Software Engineer',
          period: 'Oct 2025 – Present',
          location: 'Lakeland, FL',
          highlights: [
            'Contributed to core functionality and reliability of the enterprise Retirement application.',
            'Led UI and Reporting modules with actionable data visualizations for key stakeholders.',
            'Implemented Docker and Kubernetes for containerized, scalable, high-availability deployments.',
          ],
        },
        {
          title: 'Senior Software Engineer',
          period: 'Jul 2023 – Oct 2025',
          location: 'United States',
          highlights: [
            'Engineered resilient enterprise software components and modernized core application workflows.',
          ],
        },
      ],
    },
    {
      company: 'Infosys',
      duration: '6 yrs 9 mos',
      roles: [
        {
          title: 'Digital Specialist Engineer',
          period: 'Apr 2022 – Jul 2023',
          location: 'United States',
          highlights: [
            'Built scalable, secure RESTful APIs in .NET Core / .NET API.',
            'Created reusable Angular and React component libraries for enterprise delivery.',
            'Architected end-to-end applications from system design through production deployment.',
          ],
        },
        {
          title: 'Technology Lead',
          period: 'Jan 2019 – Apr 2022',
          location: 'Tampa, FL',
          highlights: [
            'Delivered full-stack MEAN, MERN, and .NET Core solutions across multi-disciplinary teams.',
            'Organized team workloads and contributed to cross-team technical strategy and architecture.',
          ],
        },
        {
          title: 'Technical Analyst',
          period: 'Nov 2016 – Dec 2018',
          location: 'Mangaluru, India',
          highlights: [
            'Built a custom Google Chrome productivity extension adopted across engineering teams.',
            'Developed Angular 5 applications and applied machine learning for data-driven automation.',
          ],
        },
      ],
    },
    {
      company: 'Robosoft Technologies',
      duration: '1 yr 10 mos',
      roles: [
        {
          title: 'Senior Software Engineer',
          period: 'Sep 2015 – Sep 2016',
          location: 'Udupi',
          highlights: [
            'Built full-stack MEAN applications for high-throughput client platforms.',
            'Ported legacy Java APIs to GoLang RESTful APIs for improved performance and concurrency.',
          ],
        },
        {
          title: 'Software Engineer',
          period: 'Dec 2014 – Aug 2015',
          location: 'Udupi',
          highlights: [
            'Modernized legacy Flash animations to standards-compliant HTML5.',
            'Developed AngularJS SPAs and implemented automated unit testing with Jasmine.',
          ],
        },
      ],
    },
    {
      company: 'I-Point Interactive Solutions Pvt Limited',
      roles: [
        {
          title: 'Programmer',
          period: 'Sep 2011 – Nov 2014',
          location: 'Mangaluru, India',
          highlights: [
            'Converted Adobe Flash/Flex applications to cross-platform HTML5 experiences.',
            'Applied advanced data visualization and data management techniques; awarded Best Employee twice.',
          ],
        },
      ],
    },
  ] as CompanyExperience[],

  education: [
    {
      institution: 'University of Colorado Boulder',
      degree: 'Master of Science, Artificial Intelligence',
      period: 'Aug 2026 – Apr 2028',
      badge: 'MS AI',
    },
    {
      institution: 'Trichy Engineering College',
      degree: 'Bachelor of Engineering (BE), Computer Science',
      period: '2007 – 2011',
      badge: 'BE CS',
    },
  ] as EducationEntry[],

  certifications: [
    'Certified Kubernetes Application Developer (CKAD)',
    'Working with Microservices in Go (Golang)',
    'LFS158: Introduction to Kubernetes',
    'GitHub Copilot',
    'Expressway to Data Science: Essential Math',
  ],

  awards: [
    'Hackathon First Place',
    'Best Employee (2×)',
    'Insta Award (2×)',
  ],

  languages: [
    { name: 'English', proficiency: 'Professional' },
    { name: 'Tamil', proficiency: 'Professional' },
    { name: 'Konkani', proficiency: 'Professional' },
    { name: 'Kannada', proficiency: 'Limited Working' },
  ] as LanguageEntry[],
};
