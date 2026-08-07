export type Page = 'home' | 'about' | 'skills' | 'experience' | 'projects' | 'contact';

export interface SkillNode {
  name: string;
  category: 'core' | 'frameworks' | 'backend' | 'tools';
  imgUrl: string;
  rating?: number;
  description?: string;
  orbit?: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: 'current' | 'previous' | 'academic';
  description: string;
  achievements?: string[];
}
