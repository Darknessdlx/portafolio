export type Locale = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory =
  | 'ai-cloud'
  | 'saas'
  | 'desktop-mobile'
  | 'enterprise';

export type ProjectVisibility = 'public' | 'private' | 'hybrid';

export type SecondaryProjectCategory = 'fullstack' | 'ai-ml' | 'backend';

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ArchitectureStep {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  tech?: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  category: ProjectCategory;
  visibility: ProjectVisibility;
  layoutVariant: 1 | 2 | 3;
  accentColor: string;
  image: string;
  secondaryImage?: string;
  year: string;
  role: LocalizedText;
  deliverables: LocalizedText[];
  stack: string[];
  metrics: ProjectMetric[];
  problem: LocalizedText;
  solution: LocalizedText;
  architectureSteps: ArchitectureStep[];
  technicalDecisions: LocalizedText[];
  outcomes: LocalizedText[];
  liveUrl?: string;
  repoUrl?: string;
  releasesUrl?: string;
  badge?: LocalizedText;
  client?: LocalizedText;
  confidentialityNote?: LocalizedText;
}

export interface SecondaryProject {
  id: string;
  title: LocalizedText;
  category: SecondaryProjectCategory;
  summary: LocalizedText;
  stack: string[];
  year: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  location: LocalizedText;
  period: LocalizedText;
  type: 'internship' | 'independent' | 'full-time';
  summary: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
  relatedProjectSlugs?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  status: LocalizedText;
  location?: LocalizedText;
  highlights?: LocalizedText[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: LocalizedText;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
}

export interface SkillGroup {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  items: string[];
}

export interface SignalCard {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  href: string;
  accentColor?: string;
  icon?: 'award' | 'factory' | 'cpu' | 'graduation' | 'file-text';
  previewImage?: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface LanguageProficiency {
  language: LocalizedText;
  level: LocalizedText;
  note?: LocalizedText;
}

export interface EngineeringPrinciple {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  handle: string;
  email: string;
  location: LocalizedText;
  timezone: string;
  cityCode: string;
  availability: LocalizedText;
  targetLocations: LocalizedText;
  headline: LocalizedText;
  heroHeadlineLines: {
    es: [string, string];
    en: [string, string];
  };
  heroSubtitle: LocalizedText;
  shortBio: LocalizedText;
  extendedBio: LocalizedText[];
  engineeringPrinciples: EngineeringPrinciple[];
  languages: LanguageProficiency[];
  socials: SocialLink[];
  signals: SignalCard[];
}
