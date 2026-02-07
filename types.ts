
export interface ExperienceItem {
  company: string;
  location?: string;
  type: string;
  totalDuration: string;
  roles: {
    title: string;
    period: string;
    duration: string;
    points?: string[];
    description?: string;
    skills?: string[];
  }[];
}

export interface LeadershipItem {
  organization: string;
  roles: {
    title: string;
    period: string;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  id?: string;
  skills?: string[];
  note?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
}
