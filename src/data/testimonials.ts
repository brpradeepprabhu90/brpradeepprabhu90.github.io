export type TestimonialCategory = 'Leadership' | 'Architecture' | 'AI & Research';

export interface Testimonial {
  id: string;
  quote: string;
  highlight: string;
  author: string;
  role: string;
  company: string;
  relationship: string;
  category: TestimonialCategory;
  featured: boolean;
  date: string;
  linkedinUrl: string;
  avatarInitials: string;
}

const LINKEDIN_RECOMMENDATIONS_URL =
  'https://www.linkedin.com/in/pradeep-prabhu-bellikoth-ramesh-12a65a56/details/recommendations/';

export const testimonials: Testimonial[] = [
  {
    id: 'varchas-rao',
    quote:
      'Pradeep is proactive, result oriented, responsible and technically sound employee and he was always ready to put all his energy and time to get the job done. He has an exceptional troubleshooting and analytical skill in Web technologies. Pradeep is a great asset to any company. Pradeep is very passionate and has great vision for his work. His focus keeps everything moving smoothly, he makes sure all the deadlines are met and makes sure that whatever project he is working on meets the highest standards.',
    highlight:
      'exceptional troubleshooting and analytical skill in Web technologies',
    author: 'Varchas Rao', // TODO: verify first name from LinkedIn
    role: 'Engineering Manager', // TODO: verify exact title from screenshot
    company: 'Robosoft', // TODO: verify company
    relationship: 'Managed Pradeep Prabhu directly',
    category: 'Leadership',
    featured: true,
    date: 'February 2017',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'HR',
  },
  {
    id: 'jeevitha-r',
    quote:
      'I had the pleasure of working alongside Pradeep at Infosys. As a Senior System Engineer, I had the opportunity to witness firsthand the exceptional skills and dedication that Pradeep brought to our team. What truly sets Pradeep apart is his strong work ethic and commitment to excellence. Even in high-pressure situations, he remained calm and focused, ensuring that deadlines were met and quality was never compromised. I have no doubt that Pradeep will continue to thrive in his career, and I highly recommend him.', // TODO: verify final sentence after "...more"
    highlight:
      'Even in high-pressure situations, he remained calm and focused, ensuring that deadlines were met and quality was never compromised.',
    author: 'Jarenshia R', // TODO: verify spelling
    role: 'Full-Stack Developer | Software Engineer (MERN)',
    company: 'Infosys',
    relationship: 'Worked with Pradeep Prabhu on the same team',
    category: 'Leadership',
    featured: false,
    date: 'May 2024',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'JR',
  },
  {
    id: 'sachin-k',
    quote:
      'Pradeep is proactive, results oriented, responsible and technically sound person. Its my pleasure to work with him at Robosoft. He explored framework like D3, Threejs, Angular and built amazing products for our team. He is always eager to explore new things, he trained our teams in many technical aspects. He can be a good asset for any organisation! All the best Pradeep.',
    highlight:
      'explored framework like D3, Threejs, Angular and built amazing products for our team',
    author: 'Sachin K.', // TODO: verify last name from LinkedIn
    role: 'Technical Architect',
    company: 'CodeCraft Technologies Pvt Ltd',
    relationship: 'Worked with Pradeep Prabhu at Robosoft',
    category: 'Architecture',
    featured: false,
    date: 'May 2019',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'SK',
  },
  {
    id: 'sai-prasad-m',
    quote:
      'Pradeep is a go getter in any Web, Cloud and other technology that he works on. He is always found learning new technologies, improving himself and bringing best practices, adhering to design principles and design patterns in projects. He is an avid researcher and can be entrusted on major tasks without qualms. He is an excellent hands-on mentor to many. He would be complete and full fledged professional to any product organization with so many diverse technologies learnt in short span.',
    highlight:
      'an avid researcher and can be entrusted on major tasks without qualms',
    author: 'Sai Prasad M',
    role: 'Software Engineer', // TODO: verify exact title
    company: 'Former Teammate',
    relationship: 'Worked with Pradeep Prabhu on the same team',
    category: 'AI & Research',
    featured: false,
    date: 'August 2016',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'SP',
  },
  {
    id: 'arijit-patra',
    quote:
      'Pradeep is one of the gems I am lucky to get an opportunity to work with. He is technically extremely sound and is a great guide. You will like working with him and you will get inspired. He keeps on participating in hackathons and keeps building side projects on different tech. He is a great creative writer too!',
    highlight:
      'keeps on participating in hackathons and keeps building side projects on different tech',
    author: 'Arijit Patra',
    role: 'Engineering & UX Design | React • TypeScript • Design Systems',
    company: 'SAP',
    relationship: 'Worked with Pradeep Prabhu on the same team',
    category: 'AI & Research',
    featured: false,
    date: 'June 2021',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'AP',
  },
  {
    id: 'raksha-kadambalithaya',
    quote:
      "Pradeep is a great developer with all the skills you want in a great software developer. From front end to back end, he's mastered top programming languages. He has been a great human being, a supportive colleague. His understanding of technical needs is outstanding. It is worth mentioning that he is a great motivator.", // TODO: verify middle sentence wording
    highlight:
      "From front end to back end, he's mastered top programming languages.",
    author: 'Raksha Kadambalithaya', // TODO: verify spelling
    role: 'Technology Analyst (.NET Core)', // TODO: verify exact title
    company: 'Infosys',
    relationship: 'Worked with Pradeep Prabhu on the same team',
    category: 'Architecture',
    featured: false,
    date: 'May 2022',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'RK',
  },
  {
    id: 'thejashree-ch',
    quote:
      'Pradeep is one of the best people I had an opportunity to work with. Always proactive in learning new technology. He has been my mentor whom I would reach out to whenever I needed any technical assistance. His zeal towards learning new things and the hard work he puts in implementing them is praise worthy. I am pretty sure that he would be a very valuable asset in any organisation he works with.',
    highlight:
      'He has been my mentor whom I would reach out to whenever I needed any technical assistance.',
    author: 'Thejashree Ch', // TODO: verify spelling
    role: 'Software Engineer', // TODO: verify exact title
    company: 'Infosys',
    relationship: 'Worked with Pradeep Prabhu on the same team',
    category: 'Leadership',
    featured: false,
    date: 'May 2022',
    linkedinUrl: LINKEDIN_RECOMMENDATIONS_URL,
    avatarInitials: 'TC',
  },
];