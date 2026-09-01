import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CVData,
  ContactInfo,
  EducationItem,
  emptyCV,
  ExperienceItem,
  SkillItem,
  CustomSection,
  TemplateId,
  Language,
} from "../types/cv";

interface CVStore {
  data: CVData;
  currentStep: number;
  setStep: (step: number) => void;
  updateContact: (patch: Partial<ContactInfo>) => void;
  setSummary: (text: string) => void;

  addExperience: (item: ExperienceItem) => void;
  updateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (fromIndex: number, toIndex: number) => void;

  addEducation: (item: EducationItem) => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;

  addSkill: (item: SkillItem) => void;
  removeSkill: (id: string) => void;

  addCustomSection: (section: CustomSection) => void;
  updateCustomSection: (id: string, patch: Partial<CustomSection>) => void;
  removeCustomSection: (id: string) => void;

  setTemplate: (id: TemplateId) => void;
  setLanguage: (lang: Language) => void;

  resetAll: () => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useCVStore = create<CVStore>()(
  persist(
    (set) => ({
      data: emptyCV,
      currentStep: 0,

      setStep: (step) => set({ currentStep: step }),

      updateContact: (patch) =>
        set((s) => ({ data: { ...s.data, contact: { ...s.data.contact, ...patch } } })),

      setSummary: (text) => set((s) => ({ data: { ...s.data, summary: text } })),

      addExperience: (item) =>
        set((s) => ({ data: { ...s.data, experience: [...s.data.experience, item] } })),
      updateExperience: (id, patch) =>
        set((s) => ({
          data: {
            ...s.data,
            experience: s.data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        })),
      removeExperience: (id) =>
        set((s) => ({ data: { ...s.data, experience: s.data.experience.filter((e) => e.id !== id) } })),
      reorderExperience: (fromIndex, toIndex) =>
        set((s) => {
          const arr = [...s.data.experience];
          const [moved] = arr.splice(fromIndex, 1);
          arr.splice(toIndex, 0, moved);
          return { data: { ...s.data, experience: arr } };
        }),

      addEducation: (item) =>
        set((s) => ({ data: { ...s.data, education: [...s.data.education, item] } })),
      updateEducation: (id, patch) =>
        set((s) => ({
          data: {
            ...s.data,
            education: s.data.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        })),
      removeEducation: (id) =>
        set((s) => ({ data: { ...s.data, education: s.data.education.filter((e) => e.id !== id) } })),

      addSkill: (item) => set((s) => ({ data: { ...s.data, skills: [...s.data.skills, item] } })),
      removeSkill: (id) =>
        set((s) => ({ data: { ...s.data, skills: s.data.skills.filter((sk) => sk.id !== id) } })),

      addCustomSection: (section) =>
        set((s) => ({ data: { ...s.data, customSections: [...s.data.customSections, section] } })),
      updateCustomSection: (id, patch) =>
        set((s) => ({
          data: {
            ...s.data,
            customSections: s.data.customSections.map((c) => (c.id === id ? { ...c, ...patch } : c)),
          },
        })),
      removeCustomSection: (id) =>
        set((s) => ({
          data: { ...s.data, customSections: s.data.customSections.filter((c) => c.id !== id) },
        })),

      setTemplate: (id) => set((s) => ({ data: { ...s.data, templateId: id } })),
      setLanguage: (lang) => set((s) => ({ data: { ...s.data, language: lang } })),

      resetAll: () => set({ data: emptyCV, currentStep: 0 }),
    }),
    {
      name: "cv_maker-storage", // clave en localStorage
    }
  )
);

export { uid };
