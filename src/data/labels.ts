import type { AppLang } from '../types/cv';

export const UI_LABELS: Record<
  AppLang,
  {
    appTitle: string;
    subtitle: string;
    editTab: string;
    previewTab: string;
    downloadPdf: string;
    loadSample: string;
    reset: string;
    template: string;
    modern: string;
    classic: string;
    accentColor: string;
    personal: string;
    experiences: string;
    education: string;
    skills: string;
    languages: string;
    interests: string;
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
    photo: string;
    uploadPhoto: string;
    removePhoto: string;
    addExperience: string;
    addEducation: string;
    addLanguage: string;
    role: string;
    company: string;
    period: string;
    description: string;
    degree: string;
    school: string;
    year: string;
    details: string;
    languageName: string;
    level: string;
    skillsHint: string;
    interestsHint: string;
    profileSection: string;
    experienceSection: string;
    educationSection: string;
    skillsSection: string;
    languagesSection: string;
    interestsSection: string;
    emptyPlaceholder: string;
  }
> = {
  fr: {
    appTitle: 'Générateur de CV',
    subtitle: 'Ss Mada-info • PDF A4 gratuit',
    editTab: 'Éditer',
    previewTab: 'Aperçu',
    downloadPdf: 'Télécharger PDF',
    loadSample: 'Exemple',
    reset: 'Vider',
    template: 'Modèle',
    modern: 'Moderne',
    classic: 'Classique',
    accentColor: 'Couleur',
    personal: 'Informations personnelles',
    experiences: 'Expériences professionnelles',
    education: 'Formations & Certifications',
    skills: 'Compétences',
    languages: 'Langues',
    interests: "Centres d'intérêt",
    fullName: 'Nom complet',
    jobTitle: 'Titre du poste',
    email: 'Email',
    phone: 'Téléphone',
    location: 'Ville, Pays',
    website: 'LinkedIn / Portfolio',
    summary: 'Profil / Résumé',
    photo: 'Photo (optionnelle)',
    uploadPhoto: 'Ajouter une photo',
    removePhoto: 'Retirer',
    addExperience: 'Ajouter une expérience',
    addEducation: 'Ajouter une formation',
    addLanguage: 'Ajouter une langue',
    role: 'Poste / Rôle',
    company: 'Entreprise',
    period: 'Période (ex: 2023 – Présent)',
    description: 'Missions principales',
    degree: 'Diplôme / Certification',
    school: 'Établissement',
    year: 'Année',
    details: 'Détails (optionnel)',
    languageName: 'Langue',
    level: 'Niveau (ex: Courant, B2)',
    skillsHint: 'Séparez chaque compétence par une virgule (ex: Excel, Word, Support IT)',
    interestsHint: 'Séparez par une virgule (ex: Lecture, Sport, Tech)',
    profileSection: 'Profil',
    experienceSection: 'Expériences Professionnelles',
    educationSection: 'Formations',
    skillsSection: 'Compétences',
    languagesSection: 'Langues',
    interestsSection: "Centres d'intérêt",
    emptyPlaceholder: 'Complétez vos informations à gauche pour voir votre CV apparaître ici.',
  },
  en: {
    appTitle: 'CV Builder',
    subtitle: 'Ss Mada-info • Free A4 PDF',
    editTab: 'Edit',
    previewTab: 'Preview',
    downloadPdf: 'Download PDF',
    loadSample: 'Sample',
    reset: 'Clear',
    template: 'Template',
    modern: 'Modern',
    classic: 'Classic',
    accentColor: 'Color',
    personal: 'Personal Information',
    experiences: 'Work Experience',
    education: 'Education & Certifications',
    skills: 'Skills',
    languages: 'Languages',
    interests: 'Interests',
    fullName: 'Full Name',
    jobTitle: 'Job Title',
    email: 'Email',
    phone: 'Phone',
    location: 'City, Country',
    website: 'LinkedIn / Portfolio',
    summary: 'Profile / Summary',
    photo: 'Photo (optional)',
    uploadPhoto: 'Upload photo',
    removePhoto: 'Remove',
    addExperience: 'Add experience',
    addEducation: 'Add education',
    addLanguage: 'Add language',
    role: 'Role / Position',
    company: 'Company',
    period: 'Period (e.g. 2023 – Present)',
    description: 'Key responsibilities',
    degree: 'Degree / Certification',
    school: 'School / Organization',
    year: 'Year',
    details: 'Details (optional)',
    languageName: 'Language',
    level: 'Level (e.g. Fluent, B2)',
    skillsHint: 'Separate skills with commas (e.g. Excel, Word, IT Support)',
    interestsHint: 'Separate with commas (e.g. Reading, Sports, Tech)',
    profileSection: 'Profile',
    experienceSection: 'Work Experience',
    educationSection: 'Education',
    skillsSection: 'Skills',
    languagesSection: 'Languages',
    interestsSection: 'Interests',
    emptyPlaceholder: 'Fill in your details on the left to see your CV appear here.',
  },
};
