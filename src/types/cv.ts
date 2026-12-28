export type AppLang = 'fr' | 'en';
export type TemplateId =
  | 'minimal'
  | 'executive'
  | 'corporate'
  | 'harvard'
  | 'timeline'
  | 'swiss';
export type FontFamily = 'inter' | 'jakarta' | 'lora';
export type FontSizeScale = 'sm' | 'md' | 'lg';
export type DensityMode = 'compact' | 'normal' | 'relaxed';
export type PhotoShape = 'circle' | 'rounded' | 'square';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  photoDataUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  year: string;
  details: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface CVData {
  personal: PersonalInfo;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  languages: LanguageItem[];
  interests: string[];
}

export interface DesignSettings {
  template: TemplateId;
  accentColor: string;
  font: FontFamily;
  fontSize: FontSizeScale;
  density: DensityMode;
  photoShape: PhotoShape;
}
