// Centralised content for The XL Academy homepage.
// All copy, links and asset paths mirror the reference site.

export const CONTACT = {
  phone: '+91 73036 09096',
  phoneHref: 'tel:+917303609096',
  whatsapp: 'https://wa.me/917303609096',
  email: 'support@thexlacademy.com',
  emailHref: 'mailto:support@thexlacademy.com',
  hq: 'HQ: YC Co-Working Space, Dwarka Sec-13, New Delhi 110078',
};

export const TOPBAR = {
  left: '📍 Online & Offline — Delhi · Gurugram · Noida · Bangalore · Pune · Mumbai',
};

export type NavItem = {
  label: string;
  href: string;
  dropdown?: {
    items: { label: string; href: string }[];
    /** Headings that segment a long dropdown (e.g. Career / Modular programs). */
    sections?: { beforeIndex: number; label: string }[];
  };
};

/** Menu links — order/structure mirrors the reference header. */
export const NAV: NavItem[] = [
  {
    label: 'Our Courses',
    href: '/#courses',
    dropdown: {
      items: [
        { label: 'Data Science with ML & Generative AI', href: '/data-science' },
        { label: 'Data Analytics with Python & Generative AI', href: '/data-analytics-python' },
        { label: 'Data Analytics', href: '/data-analytics' },
        { label: 'MIS & Reporting', href: '/mis-reporting' },
        { label: 'Python & Pandas', href: '/python' },
        { label: 'Machine Learning', href: '/machine-learning' },
        { label: 'SQL Server', href: '/sql-server' },
        { label: 'Power BI', href: '/power-bi' },
        { label: 'Tableau', href: '/tableau' },
        { label: 'Advanced Excel', href: '/advanced-excel' },
      ],
      sections: [
        { beforeIndex: 0, label: 'Career Programs' },
        { beforeIndex: 4, label: 'Modular Courses' },
      ],
    },
  },
  {
    label: 'Branches',
    href: '#',
    dropdown: {
      items: [
        { label: 'New Delhi (HO)', href: '/branch-delhi' },
        { label: 'Gurugram', href: '/branch-gurugram' },
        { label: 'Noida', href: '/branch-noida' },
        { label: 'Bangalore', href: '/branch-bangalore' },
        { label: 'Pune', href: '/branch-pune' },
        { label: 'Mumbai', href: '/branch-mumbai' },
      ],
    },
  },
  { label: 'Placement', href: '/placement' },
  { label: 'Enroll Now', href: '/enroll' },
  {
    label: 'More',
    href: '#',
    dropdown: {
      items: [
        { label: 'Pay Now', href: '/pay-now' },
        { label: 'Education Loan', href: '/education-loan' },
      ],
    },
  },
];

export const STATS = [
  { count: 10, suffix: 'k', label: 'Students Enrolled' },
  { count: 14, suffix: '+', label: 'Years of Experience' },
  { count: 50, suffix: '+', label: 'Hiring Partners' },
  { count: 98, suffix: '%', label: 'Placement Rate' },
];

export const FEATURES = [
  {
    icon: '🎯',
    title: 'Industry-Aligned Curriculum',
    body: 'Regularly updated with the latest tools, technologies, market demands and industry hiring requirements.',
  },
  {
    icon: '🛠️',
    title: 'Hands-On Learning from Day One',
    body: 'Learn by doing with live projects, real datasets, and practical assignments & become Master in industry tools through practical training.',
  },
  {
    icon: '👨‍🏫',
    title: 'Industry Expert Trainers',
    body: 'Get trained by experienced professionals with 10+ years of industry expertise, who bring real-world insights, practical knowledge, and interview-focused guidance to every session.',
  },
  {
    icon: '💼',
    title: '100% Placement Support',
    body: 'Get job-ready with Resume Building, LinkedIn Optimization, Mock Interviews, Career Mentoring & Placement Assistance.',
  },
];

export type Course = {
  title: string;
  href: string;
  img: string;
  rating: string;
  stacks: string;
  duration: string;
  mode: string;
  outcome: string;
};

export const COURSES: Course[] = [
  {
    title: 'Data Analytics with Python & Generative AI',
    href: '/data-analytics-python',
    img: '/images/course-data-analytics-python.jpg',
    rating: '4.8 / 5',
    stacks: 'Advanced Excel, SQL, Power BI, Tableau, Python, Generative AI',
    duration: '6 Months',
    mode: 'Online & Offline',
    outcome: 'Data / Marketing / Product Analyst',
  },
  {
    title: 'Data Science with ML & Generative AI',
    href: '/data-science',
    img: '/images/course-data-science.jpg',
    rating: '4.8 / 5',
    stacks: 'Python, Statistics, ML, Generative AI, Excel, Tableau, Power BI, SQL',
    duration: '8 Months',
    mode: 'Online & Offline',
    outcome: 'Data Scientist / ML Engineer',
  },
  {
    title: 'Data Analytics',
    href: '/data-analytics',
    img: '/images/course-data-analytics.jpg',
    rating: '4.9 / 5',
    stacks: 'Advanced Excel, SQL, Power BI, Tableau',
    duration: '4 Months',
    mode: 'Online & Offline',
    outcome: 'Business / Operations Analyst',
  },
  {
    title: 'MIS & Reporting',
    href: '/mis-reporting',
    img: '/images/course-mis-reporting.jpg',
    rating: '4.8 / 5',
    stacks: 'Advanced Excel, VBA Automation, SQL, MIS Dashboards',
    duration: '4 Months',
    mode: 'Online & Offline',
    outcome: 'MIS Analyst / Reporting Specialist',
  },
];

export type TechKey =
  | 'python'
  | 'machine-learning'
  | 'sql-server'
  | 'power-bi'
  | 'tableau'
  | 'advanced-excel'
  | 'pandas'
  | 'numpy'
  | 'statistics';

export const TECHNOLOGIES: { label: string; href: string; key: TechKey }[] = [
  { label: 'Python', href: '/python', key: 'python' },
  { label: 'Machine Learning', href: '/machine-learning', key: 'machine-learning' },
  { label: 'SQL Server', href: '/sql-server', key: 'sql-server' },
  { label: 'Power BI', href: '/power-bi', key: 'power-bi' },
  { label: 'Tableau', href: '/tableau', key: 'tableau' },
  { label: 'Advanced Excel', href: '/advanced-excel', key: 'advanced-excel' },
  { label: 'Pandas', href: '/python', key: 'pandas' },
  { label: 'NumPy', href: '/python', key: 'numpy' },
  { label: 'Statistics', href: '/data-science', key: 'statistics' },
];

export const GALLERY: string[] = Array.from(
  { length: 16 },
  (_, i) => `/images/gallery/g${i + 1}.jpg`,
);

export const JOURNEY = [
  { title: 'Join Free Demo Class', body: 'Experience our teaching style before you commit.' },
  { title: 'Learn from Expert Trainers', body: 'Concept-first sessions led by working professionals.' },
  { title: 'Practice on Live Projects', body: 'Apply skills to real business case studies.' },
  { title: 'Resume & Interview Training', body: 'Build a standout profile and crack interviews.' },
  { title: 'Appear for Placement Drives', body: 'Get connected to hiring partners and referrals.' },
  { title: 'Start Your Career in Analytics', body: 'Step into your new role, job-ready and confident.' },
];

export type Testimonial = {
  name: string;
  initials: string;
  avatar?: string;
  body: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dinesh Sharma',
    initials: 'DS',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXC5O7LBObFXTieA1oAwTtA2QWgxOypTKhqcieRCBsZzyw4aYs=w54-h54-p-rp-mo-br100',
    body: "I'm currently pursuing a Data Analysis course at The XL Academy, learning Excel, SQL, and Power BI. The teaching quality here is outstanding — each instructor has excellent subject knowledge and makes concepts clear and practical. If you're planning a future in Data Analysis, I highly recommend The XL Academy.",
  },
  {
    name: 'Rahul Verma',
    initials: 'RV',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjWS3rnHuTDxHCMUeuf0_TQ_sfDLYIpZIXdkJf7-CCzUvO9VoUc=w54-h54-p-rp-mo-br100',
    body: 'Faculty is an excellent trainer who explains data analytics concepts with great clarity and real-world examples. His teaching style is practical, engaging, and beginner-friendly — always supportive and patient with doubts, ensuring every student understands the topic thoroughly.',
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    avatar: '/images/priya-nair.png',
    body: 'Faculty is an outstanding mentor for Excel, SQL and Power BI. His teaching is clear, practical, and easy to understand even for beginners — every concept explained step by step with real-world examples. Because of his guidance, my Excel efficiency and SQL understanding have improved significantly. Highly recommended!',
  },
  {
    name: 'Amit Kulkarni',
    initials: 'AK',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjWWkGpYl-nNZ32EVAJ4IEkKpuDORbGkEtzeVsWWexLoMrFniKg=w54-h54-p-rp-mo-br100',
    body: 'An excellent data-analytics tutor at XL Academy Gurgaon who made complex concepts simple and practical. Well-structured course with clear explanations, real-world examples, and hands-on projects in Excel, SQL, Python, and Power BI/Tableau. I now feel confident analyzing data and creating meaningful visualizations.',
  },
  {
    name: 'Sneha Reddy',
    initials: 'SR',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjWQG2BTCEHJm_kshJ8HjRWEcm9k8dBvdXKQ7rs9H07ZvOblOIPcWA=w54-h54-p-rp-mo-br100',
    body: "Faculty is an amazing teacher! His teaching style is highly effective and incredibly engaging. He has a unique way of making complex topics easy to understand, and his sense of humour makes every class fun and lively. Truly one of the best teachers I've had!",
  },
  {
    name: 'Vikram Singh',
    initials: 'VS',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjULvawDgLhXQ6N7xRh0SK0U-2WbvgZbOQVVPxbFkJJ3UVrmfc4=w54-h54-p-rp-mo-br100',
    body: "Faculty is an excellent teacher. He explains every concept in a very simple and practical way, and his teaching style is interactive and easy to follow. I've gained a lot of confidence in using Excel after his classes. Highly recommended for anyone who wants to master advanced Excel!",
  },
  {
    name: 'Neha Gupta',
    initials: 'NG',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXKKLK-E3fG6MZVICv8Mgicu9cHBQsAKDKH0fkGP-iyMTKJ_T8=w54-h54-p-rp-mo-br100',
    body: 'I was looking for an online data science course at an affordable price with better support. My friend suggested The XL Academy — the best institute for online and offline courses.',
  },
  {
    name: 'Arjun Menon',
    initials: 'AM',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjUdTWjE2deHqFxDV58mJkw2VH7uKeV8Tp0TnG-m5oIx1N9xVWk=w54-h54-p-rp-mo-br100',
    body: 'The courses provided by XL Academy are as per market requirements, and the faculty is very good — they get into each and every concept in detail while giving sessions.',
  },
  {
    name: 'Pooja Iyer',
    initials: 'PI',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXWyq1_P3YZubwe4Wux8l14MsDm_xjJ2bMCN8En_tU3HP1c7VO0iw=w54-h54-p-rp-mo-ba12-br100',
    body: 'Excellent faculty here. Great learning experience — clear explanations and real-world examples make Data Analytics easy to grasp. A major reason to study Data Analytics in offline mode.',
  },
  {
    name: 'Karan Malhotra',
    initials: 'KM',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjWdb-3jrGn-u0G8a1h_rfNAVG40Y4Opq58zJzbZr8GArM0UpUw=w54-h54-p-rp-mo-br100',
    body: 'Where learning and faith come together, there comes The XL Academy — living up to its name. The real assets are the students who get placed after learning here. Trust your gut and enrol; the faculty will take care of the rest. All the best!',
  },
];

export const FAQS = [
  {
    q: 'Who can join these courses?',
    a: 'Anyone from a 12th pass, Graduation, MBA, IT & Non-IT background can join our analytics programs.',
  },
  {
    q: 'Do you offer Online & Offline classes?',
    a: 'Yes — we provide both Online & Offline training with the same quality and practical exposure.',
  },
  {
    q: 'Are these courses beginner-friendly?',
    a: 'Yes. We start from the basics and take you to an advanced professional level step-by-step.',
  },
  {
    q: 'Is placement guaranteed?',
    a: 'We provide 100% placement assistance — interview calls, referrals and job support. Final selection depends on student performance.',
  },
  {
    q: 'Do you provide certificates?',
    a: 'Yes — after successful completion, students receive course completion certificates.',
  },
  {
    q: 'What is the average salary after the course?',
    a: 'Salaries start from ₹4–6 LPA and go up to ₹20 LPA depending on skills, location and interview performance.',
  },
];

export const FOOTER_LINKS = {
  branches: [
    { label: 'New Delhi (HO)', href: '/branch-delhi' },
    { label: 'Gurugram', href: '/branch-gurugram' },
    { label: 'Noida', href: '/branch-noida' },
    { label: 'Bangalore', href: '/branch-bangalore' },
    { label: 'Pune', href: '/branch-pune' },
    { label: 'Mumbai', href: '/branch-mumbai' },
  ],
  courses: [
    { label: 'Data Science with ML & Generative AI', href: '/data-science' },
    { label: 'Data Analytics with Python & Generative AI', href: '/data-analytics-python' },
    { label: 'Data Analytics', href: '/data-analytics' },
    { label: 'MIS & Reporting', href: '/mis-reporting' },
    { label: 'Python & Pandas', href: '/python' },
    { label: 'Power BI', href: '/power-bi' },
    { label: 'Tableau', href: '/tableau' },
    { label: 'SQL Server', href: '/sql-server' },
    { label: 'Advanced Excel', href: '/advanced-excel' },
  ],
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/thexla' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/thexlacademy/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@thexlacademy' },
    { label: 'Instagram', href: 'https://instagram.com/academythexl' },
  ],
  legal: [
    { label: 'Blog', href: '/blog' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
    { label: 'Refund Policy', href: '/cancellation-refund' },
  ],
};

/** Demo enquiry endpoint (Google Apps Script Web App), mirrors reference. */
export const DEMO_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyV3HXCiL_Byibth5crnjCZDNFN2ly-kvTo8wn4b1DRmuHsnp6Z4tWFk2VPHWX_EVc/exec';
