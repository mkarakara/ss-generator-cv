import type { AppLang, CVData } from '../types/cv';

export const SAMPLE_CV: Record<AppLang, CVData> = {
  fr: {
    personal: {
      fullName: 'Rado Rakoto',
      jobTitle: 'Assistant Administratif & Informatique',
      email: 'rado.rakoto@example.com',
      phone: '+261 34 00 000 00',
      location: 'Antananarivo, Madagascar',
      website: 'linkedin.com/in/radorakoto',
      summary:
        'Professionnel rigoureux et polyvalent, spécialisé en bureautique avancée, gestion documentaire et support informatique de premier niveau. Habitué au travail à distance et orienté résultats.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Opérateur de Saisie & Support Bureautique',
        company: 'Mada Digital Services',
        period: '2024 – Présent',
        location: 'Antananarivo',
        description:
          '• Traitement et structuration de bases de données clients sous Excel\n• Rédaction de rapports hebdomadaires et mise en forme de documents Word\n• Assistance quotidienne aux équipes sur les outils collaboratifs en ligne',
      },
      {
        id: 'exp-2',
        role: 'Stagiaire Informatique',
        company: 'Cabinet Horizon',
        period: '2023 – 2024',
        location: 'Antananarivo',
        description:
          '• Maintenance matérielle et logicielle de 15 postes de travail\n• Formation interne sur les bonnes pratiques numériques et la messagerie',
      },
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Certification Bureautique & Informatique Professionnelle',
        school: 'Ss Mada-info',
        year: '2024',
        details: 'Formation intensive en ligne — Excel, Word, PowerPoint, Anglais pro',
      },
      {
        id: 'edu-2',
        degree: 'Baccalauréat Série D',
        school: 'Lycée Moderne',
        year: '2022',
        details: 'Mention Assez Bien',
      },
    ],
    skills: [
      'Microsoft Excel',
      'Microsoft Word',
      'PowerPoint',
      'Google Workspace',
      'Support IT',
      'Organisation',
      'Travail en équipe',
    ],
    languages: [
      { id: 'lang-1', name: 'Français', level: 'Courant (C1)' },
      { id: 'lang-2', name: 'English', level: 'Intermédiaire (B2)' },
      { id: 'lang-3', name: 'Malagasy', level: 'Langue maternelle' },
    ],
    interests: ['Veille technologique', 'Lecture', 'Football'],
  },
  en: {
    personal: {
      fullName: 'Rado Rakoto',
      jobTitle: 'Administrative & IT Assistant',
      email: 'rado.rakoto@example.com',
      phone: '+261 34 00 000 00',
      location: 'Antananarivo, Madagascar',
      website: 'linkedin.com/in/radorakoto',
      summary:
        'Detail-oriented and versatile professional specializing in advanced office tools, document management, and first-line IT support. Experienced in remote collaboration and results-driven workflows.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Data Entry & Office Support Specialist',
        company: 'Mada Digital Services',
        period: '2024 – Present',
        location: 'Antananarivo',
        description:
          '• Managed and structured client databases using Microsoft Excel\n• Prepared weekly operational reports and formatted corporate documents\n• Supported internal teams on cloud collaboration tools',
      },
      {
        id: 'exp-2',
        role: 'IT Support Intern',
        company: 'Horizon Consulting',
        period: '2023 – 2024',
        location: 'Antananarivo',
        description:
          '• Performed hardware and software maintenance across 15 workstations\n• Guided staff on digital best practices and email productivity',
      },
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Professional Office & IT Certification',
        school: 'Ss Mada-info',
        year: '2024',
        details: 'Intensive online program — Excel, Word, PowerPoint, Business English',
      },
      {
        id: 'edu-2',
        degree: 'High School Diploma (Science)',
        school: 'Modern High School',
        year: '2022',
        details: 'Graduated with Honors',
      },
    ],
    skills: [
      'Microsoft Excel',
      'Microsoft Word',
      'PowerPoint',
      'Google Workspace',
      'IT Support',
      'Time Management',
      'Teamwork',
    ],
    languages: [
      { id: 'lang-1', name: 'French', level: 'Fluent (C1)' },
      { id: 'lang-2', name: 'English', level: 'Intermediate (B2)' },
      { id: 'lang-3', name: 'Malagasy', level: 'Native' },
    ],
    interests: ['Tech Trends', 'Reading', 'Football'],
  },
};

export const EMPTY_CV: CVData = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
  },
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  interests: [],
};
