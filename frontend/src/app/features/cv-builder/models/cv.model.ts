export interface CvFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  professionalTitle: string;
  yearsOfExperience: string;
  summary: string;
  experience: string;
  education: string;
  technicalSkills: string;
  softSkills: string;
  languages: string;
  certifications: string;
  projects: string;
  interests: string;
}

export interface GeneratedCvResponse {
  profile: string;
  keywords: string[];
  suggestedTitle: string;
  content: CvFormData;
}