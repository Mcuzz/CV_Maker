export interface ContactInfo {
  firstName: string;
  lastName: string;
  jobTitle: string;
  photo: string | null; // dataURL
  email: string;
  phone: string;
  postalCode: string;
  city: string;
  birthdate?: string;
  linkedin?: string;
  drivingLicense?: string;
  nationality?: string;
  workPermit?: string;
  website?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string; // "" o "Present"
  location: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate: string;
  description?: string;

}

export interface SkillItem {
  id: string;
  name: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: { id: string; text: string; link?: string }[];
}

export type TemplateId = "minimal" | "sidebar-color" | "timeline" | "editorial-bold";
export type Language = "es" | "en";

export interface CVData {
  contact: ContactInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  location?: string;
  skills: SkillItem[];
  customSections: CustomSection[];
  templateId: TemplateId;
  language: Language;
}

export const emptyCV: CVData = {
  contact: {
    firstName: "",
    lastName: "",
    jobTitle: "",
    photo: null,
    email: "",
    phone: "",
    postalCode: "",
    city: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  customSections: [],
  templateId: "minimal",
  language: "es",
};

export const STEP_LABELS = [
  "Contacto",
  "Experiencia",
  "Educación",
  "Skills",
  "Descripción",
  "Secciones",
  "Revisión",
] as const;
