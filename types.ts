export enum TemplateType {
  MODERN = 'Modern',
  CLASSIC = 'Classic',
  MINIMAL = 'Minimal'
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface ResumeData {
  targetRole?: string;
  industryKeywords?: string;
  profilePicture?: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export interface AnalysisResult {
  match_score: number;
  analysis_summary: string;
  keyword_analysis: {
    matched_terms: string[];
    missing_terms: string[];
  };
  improvement_suggestions: {
    section: string;
    suggestion: string;
  }[];
}

export interface LoadingState {
  isGenerating: boolean;
  isAnalyzing: boolean;
  message: string;
}