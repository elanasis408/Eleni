// Portfolio content for Eleni Sisay Tilahun
// Integrating Information Science, Frontend & Systems Engineering,
// Entrepreneurial ventures (Heaven Cookie Delivery, Shoe Care Concept),
// Customer Service Operations, and Personal Aspirations (Travel, Ambition, Communicating & Helping).

export const profile = {
  name: "Eleni Sisay Tilahun",
  shortName: "Eleni Tilahun",
  initials: "ET",
  headline: "Information Science Graduate · Frontend Developer & Operations Builder",
  title: "Systems Architecture, Citizen Tech, Database Integration & Entrepreneurship",
  location: "Addis Ababa, Ethiopia",
  phone: "+251 947 180 318",
  email: "elanisisay408@gmail.com",
  portrait: "/images/eleni-portrait.jpg",
  summary:
    "Information Science graduate from Haramaya University (B.Sc., 3.43 CGPA; 68% National Exit Exam) combining rigorous systems thinking, database integration, and modern web development with entrepreneurial hustle and empathetic customer operations.",
  objective:
    "Prepared to bring structured systems thinking, cross-functional adaptability, and human-first operations to the Dubai Business Associates Programme 2027 and forward-thinking tech ventures.",
  bio: [
    "I'm an ambitious builder at the intersection of technology, human workflows, and business execution. Whether I'm building a 10-screen citizen portal with Next.js 16 or managing end-to-end fulfillment for an artisanal food startup, I bring structured clarity, deep curiosity, and genuine warmth.",
    "Beyond screens and databases, I love traveling, exploring new cultures, and connecting with people from all walks of life. Helping others and communicating transparently is at the core of everything I create.",
  ],
  traits: [
    { title: "Ambitious & Future-Focused", desc: "Driven to operate at scale, targeting global leadership via the Dubai Business Associates Programme 2027." },
    { title: "Avid Traveler & Explorer", desc: "Passionate about crossing borders, learning new perspectives, and applying cross-cultural agility to complex problems." },
    { title: "Human-First Communicator", desc: "Deep empathy for end-users, customers, and cross-functional teams; obsessed with clarity and mutual growth." },
    { title: "End-to-End Problem Solver", desc: "Equally at home writing TypeScript & SQL or coordinating logistics, typography, and customer touchpoints." },
  ],
};

export const stats = [
  { value: "3.43", label: "Final CGPA · B.Sc." },
  { value: "10+", label: "Production Screens Built" },
  { value: "19", label: "REST APIs Integrated" },
  { value: "2", label: "Ventures Initiated" },
  { value: "2027", label: "DBA Programme Candidate" },
];

export const entrepreneurialExperience = [
  {
    role: "Founder & Operations Lead",
    venture: "Heaven Cookie Delivery",
    location: "Addis Ababa, Ethiopia",
    period: "Ongoing Venture",
    category: "Food Tech · Artisanal Delivery · Brand Operations",
    badge: "Entrepreneurial",
    accent: "#c4581f",
    description:
      "Established and managed an artisanal food delivery startup specializing in cookies and dabo kolo sold by weight, overseeing end-to-end fulfillment from custom order intake to doorstep delivery.",
    achievements: [
      "Directed brand identity and visual marketing, designing promotional posters and customer-facing materials with deliberate typography, layout, and messaging.",
      "Streamlined custom ordering logistics and customer communication to ensure accurate order tracking, timely delivery, and consistent service quality.",
      "Managed inventory, unit economics by weight, and customer relationship feedback loops across Addis Ababa neighborhoods.",
    ],
    skills: ["Brand Identity", "Visual Marketing", "Logistics & Fulfillment", "Customer Communication", "Typography & Design"],
  },
  {
    role: "Service & Workflow Designer",
    venture: "On-Demand Shoe Care Delivery Concept",
    location: "Addis Ababa, Ethiopia",
    period: "Product & Workflow Blueprint",
    category: "Service Design · Mobile Touchpoints · Workflow Architecture",
    badge: "Design Concept",
    accent: "#12345c",
    description:
      "Mapped the end-to-end operational workflow for an application-based shoe washing and home-delivery service, focusing on fast turnaround times and frictionless doorstep pickups.",
    achievements: [
      "Mapped the complete customer journey from booking, doorstep pickup, quality inspection, processing, to scheduled handoff.",
      "Designed mobile-first user and operational touchpoints to minimize order friction and coordinate pickup-to-delivery handoffs.",
      "Formulated intake SLAs, tracking states, and automated status notifications for seamless service visibility.",
    ],
    skills: ["Service Design", "Journey Mapping", "Mobile-First UX", "Operations Architecture", "SLA & Logistics Design"],
  },
];

export const techExperience = [
  {
    role: "Public Frontend Developer Intern — Harari PCC Portal",
    organization: "Harari People Regional State Innovation and Technology Agency (HINTA)",
    location: "Harar, Ethiopia",
    period: "May 2026 – June 2026",
    category: "GovTech · Citizen Services · Frontend Architecture",
    stack: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Prisma Studio",
      "WCAG 2.1 AA",
      "REST APIs",
    ],
    points: [
      "Designed and built all 10 citizen-facing screens: landing page, authentication, 5-step application wizard with debounced autosave, document upload, randomized assessment, status tracking, print-optimized certificates, public verification, and notifications.",
      "Integrated 19 REST API endpoints, validated data storage and schema constraints via Prisma Studio, and enforced WCAG 2.1 Level AA accessibility across mobile-first layouts rigorously tested on Chrome, Firefox, and Edge.",
    ],
  },
  {
    role: "IT Specialist Intern — Database Integration & Network Installation",
    organization: "Civil Service Human Resource Development Organization (CSHRDO)",
    location: "Ethiopia",
    period: "Practical Internship",
    category: "Enterprise Systems · Databases · Network Infrastructure",
    points: [
      "Integrated organizational databases to support structured records and reliable internal workflows.",
      "Executed network installation, connectivity setup, and infrastructure maintenance tasks across offices.",
    ],
  },
  {
    role: "Technical Support & Customer Service Intern (National ID Registration Officer)",
    organization: "Otech Engineering and Technology Solutions PLC",
    location: "Haramaya, Ethiopia",
    period: "6 Months",
    category: "Identity Systems · Customer Service · Frontline Support",
    points: [
      "Delivered frontline technical support and customer service while operating digital National ID registration systems.",
      "Validated applicant identity data and resolved routine system bottlenecks to maintain uninterrupted daily service.",
    ],
  },
];

export const professionalExperience = [
  {
    role: "Customer Service Operations Associate",
    company: "Service Operations",
    location: "Addis Ababa, Ethiopia",
    period: "2 Months",
    category: "Operations · Client Advocacy · Issue Resolution",
    points: [
      "Supported daily customer service operations, resolving client inquiries promptly while maintaining a structured, empathetic communication style.",
      "Documented recurring customer feedback and operational bottlenecks to help streamline issue escalation and improve response turnaround.",
      "Collaborated with internal team members in a fast-paced environment to meet daily service quality expectations.",
    ],
  },
];

export const projects = [
  {
    title: "Student Information Management System",
    focus: "Final-Year Capstone · Haramaya Univ. Model School",
    tags: ["Systems Analysis", "Database Design", "Information Architecture", "Institutional Research"],
    metric: "Model School Capstone",
    description:
      "Designed to organize student records and address practical institutional information-management needs; evaluated for research depth, data analysis, and real-world applicability.",
  },
  {
    title: "Data Science Mini Project",
    focus: "Python Frameworks · Applied Data Analytics",
    tags: ["Python", "Pandas", "Data Warehousing", "System Administration"],
    metric: "Data Analytics",
    description:
      "Developed an applied data science mini project using Python frameworks alongside coursework in Data Science, Database Management, Warehousing, and System Administration.",
  },
  {
    title: "Organizational Change Seminar",
    focus: "Research & Structured Problem-Solving",
    tags: ["Research", "Executive Presentation", "Change Management"],
    metric: "Academic Seminar",
    description:
      "Researched, prepared, and presented an academic seminar analyzing organizational change processes, structural agility, and structured problem-solving.",
  },
];

export const education = [
  {
    qualification: "B.Sc. in Information Science",
    institution: "Haramaya University, College of Computing & Informatics",
    date: "February 19, 2025",
    result: "Final CGPA: 3.43",
  },
  {
    qualification: "National Exit Exam",
    institution: "Ministry of Education / Haramaya University",
    date: "June 2024",
    result: "Score: 68 / 100",
  },
];

export const competencies = [
  {
    domain: "Databases & Systems",
    items: [
      "Database Integration",
      "Data Curation & Warehousing",
      "Information Systems Management",
      "Python (Data Science Frameworks)",
      "Prisma Studio & Schema Modeling",
    ],
  },
  {
    domain: "Frontend & Digital Products",
    items: [
      "Next.js 16 & React",
      "TypeScript",
      "Tailwind CSS & shadcn/ui",
      "TanStack Query",
      "Mobile-First Responsive Design",
      "WCAG 2.1 AA Accessibility",
    ],
  },
  {
    domain: "Infrastructure & Support",
    items: [
      "Network Installation",
      "System Administration",
      "Computer Networking",
      "Technical Support",
      "Identity Data Validation",
    ],
  },
  {
    domain: "Business, Operations & Brand",
    items: [
      "Service & Workflow Design",
      "Doorstep Logistics & Fulfillment",
      "Visual Marketing & Typography",
      "Customer Advocacy & Communication",
      "Process Bottleneck Resolution",
      "Organizational Change Concepts",
    ],
  },
];

export const travelAndAspirations = {
  quote:
    "“Travel expands our canvas of empathy. When you cross geographies, you don't just see new landscapes — you discover how differently and beautifully humans solve life's daily challenges.”",
  interests: [
    {
      title: "Global Ambition: Dubai Business Associates 2027",
      desc: "Targeting an intensive immersion in strategy, global business, and modern digital governance in the MENA hub.",
      icon: "✈",
    },
    {
      title: "Passionate Travel & Cultural Exploration",
      desc: "Lover of architecture, culinary traditions, and vibrant cities across East Africa and beyond. Every journey feeds my creative design eye.",
      icon: "🌍",
    },
    {
      title: "Community Service & Mentorship",
      desc: "Active in university ethics, youth empowerment, and making digital tools genuinely accessible to non-technical citizens.",
      icon: "🤝",
    },
    {
      title: "Artisanal & Aesthetic Design",
      desc: "From Heaven Cookie Delivery posters to print-ready municipal certificates, I care deeply about typography, tactile layout, and brand poise.",
      icon: "✨",
    },
  ],
};

export const activities = [
  {
    title: "Active Member — Ethics and Anti-Corruption Club",
    detail: "Haramaya University · Awarded Certificate of Recognition for active participation and commitment.",
  },
  {
    title: "Entrepreneurship Training Participant",
    detail: "Entrepreneurship and Technology Incubation Directorate (ETID), Haramaya University · June 2024.",
  },
  {
    title: "Continuous Learning: Customer Success & Project Support",
    detail: "Courses in progress — HP LIFE.",
  },
];

export const languages = [
  { language: "English", level: "Proficient (Professional Working Proficiency)", dots: 4 },
  { language: "Amharic", level: "Native / Fluent", dots: 5 },
];

export const referees = [
  {
    name: "Wabi Jifara (MSc)",
    role: "Lecturer, Dept. of Information Science, Haramaya University",
    email: "wabijifara26@gmail.com",
    phone: "+251 917 221 099",
  },
  {
    name: "Irandufa Indebu",
    role: "Head, Dept. of Information Science, Haramaya University",
    email: "irandufa@gmail.com",
    phone: "+251 255 530 039",
  },
  {
    name: "Abebe Shimefis",
    role: "Lecturer, Dept. of Information Science, Haramaya University · Bldg. XIII, Office 31",
    email: "Abebeshimefis08@gmail.com",
    phone: "+251 453 539 050",
  },
];
