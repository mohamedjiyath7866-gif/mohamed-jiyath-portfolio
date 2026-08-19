export interface EducationEntry {
  degree: string;
  specialization: string;
  period: string;
  institution: string;
  active: boolean;
}

export interface RoleEntry {
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  date: string;
}

export interface ProjectEntry {
  number: string;
  type: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  points: string[];
}

export interface ProfileSkills {
  logistics: string[];
  technical: string[];
  professional: string[];
}

export interface GeneratedProfile {
  name: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  about: string;
  interests: string[];
  skills: ProfileSkills;
  education: EducationEntry[];
  experience: RoleEntry[];
  internships: RoleEntry[];
  certifications: CertificationEntry[];
  projects: ProjectEntry[];
  achievements: string[];
  resume: string;
}
