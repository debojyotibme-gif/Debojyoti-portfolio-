
import { ExperienceItem, LeadershipItem, CertificationItem, ProjectItem } from './types';

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/debojyotisahatech",
  github: "https://github.com/sahajyoti",
  email: "debojyoti.bme@gmail.com"
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "AM Medical Centre",
    location: "Kolkata, West Bengal, India",
    type: "Full-time",
    totalDuration: "1 yr 1 mo",
    roles: [
      {
        title: "Senior Executive Biomedical Engineer",
        period: "Aug 2025 - Present",
        duration: "7 mos"
      },
      {
        title: "Biomedical Engineer",
        period: "Feb 2025 - Aug 2025",
        duration: "7 mos"
      }
    ]
  },
  {
    company: "UniFas",
    type: "Full-time",
    totalDuration: "3 yrs 5 mos",
    roles: [
      {
        title: "CEO",
        period: "Oct 2022 - Present",
        duration: "3 yrs 5 mos"
      }
    ]
  },
  {
    company: "Internshala",
    type: "Part-time",
    totalDuration: "1 yr 9 mos",
    roles: [
      {
        title: "Campus Ambassador",
        period: "Jun 2023 - Feb 2025",
        duration: "1 yr 9 mos",
        points: [
          "Represented Internshala on campus, enhancing brand visibility.",
          "Organized events and workshops, boosting student engagement.",
          "Facilitated talent acquisition by referring top candidates."
        ]
      }
    ]
  },
  {
    company: "Siemens Healthineers",
    type: "Industrial Training",
    totalDuration: "1 mo",
    roles: [
      {
        title: "Industrial Trainee",
        period: "Dec 2023 - Dec 2023",
        duration: "1 mo",
        points: [
          "In-depth Familiarity with Siemens instrumentation systems (CT, X-Ray).",
          "Practical Application: Hands-on installation, calibration, and troubleshooting.",
          "Safety: Prioritized safety protocols and regulatory compliance."
        ],
        skills: ["X-ray", "Biological Engineering", "Troubleshooting"]
      }
    ]
  }
];

export const LEADERSHIP: LeadershipItem[] = [];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Biomedical Engineer Trainee",
    issuer: "AMRI Hospitals",
    date: "Aug 2023",
    skills: ["X-ray", "Biomedical Eng."]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "IoT IV Bag Monitoring",
    description: "A smart clinical solution for real-time IV fluid level monitoring. Integrated hardware sensors with a cloud-based dashboard to ensure patient safety and reduce nurse workload.",
    tags: ["IoT", "Hardware", "C++", "Healthcare"]
  },
  {
    title: "Secure Payment UI Architect",
    description: "Developed a mission-critical responsive payment interface with robust validation and security features. Focused on high-fidelity UX for medical-grade billing systems.",
    tags: ["Frontend", "React", "Security", "UX"]
  },
  {
    title: "Clinical Record Manager",
    description: "A specialized web application for managing patient semantic records. Built with modern web standards to ensure data integrity and accessibility in fast-paced clinical environments.",
    tags: ["Web Dev", "Clinical Tech", "Database"]
  }
];

export const CLIENT_PROJECTS = [
  {
    title: "Dipankar Electric",
    description: "A premium digital ecosystem for high-end electrical services. Features automated scheduling and modern service presentation.",
    url: "https://dipankarelectric.site",
    category: "Electrical Engineering Solutions",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Rumpa Furniture",
    description: "Sophisticated e-commerce catalog for premium furniture. Built with optimized visualization and high-speed user experience.",
    url: "https://rumpafurniture.netlify.app",
    category: "Luxury Furniture E-commerce",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop"
  }
];
