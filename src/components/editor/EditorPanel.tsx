import { useState, type ChangeEvent } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Languages,
  Heart,
  Upload,
  X,
} from 'lucide-react';
import type { AppLang, CVData, ExperienceItem, EducationItem, LanguageItem } from '../../types/cv';
import { UI_LABELS } from '../../data/labels';

interface EditorPanelProps {
  cv: CVData;
  setCv: React.Dispatch<React.SetStateAction<CVData>>;
  lang: AppLang;
}

type SectionKey =
  | 'personal'
  | 'experiences'
  | 'education'
  | 'skills'
  | 'languages'
  | 'interests';

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0a2a66] focus:outline-none focus:ring-2 focus:ring-[#0a2a66]/15';

export function EditorPanel({ cv, setCv, lang }: EditorPanelProps) {
  const t = UI_LABELS[lang];
  const [openSection, setOpenSection] = useState<SectionKey>('personal');
  const [skillsText, setSkillsText] = useState(() => cv.skills.join(', '));
  const [interestsText, setInterestsText] = useState(() => cv.interests.join(', '));

  const toggleSection = (key: SectionKey) => {
    setOpenSection((prev) => (prev === key ? 'personal' : key));
  };

  const updatePersonal = (field: keyof CVData['personal'], value: string) => {
    setCv((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert(lang === 'fr' ? 'Image trop grande (max 2 Mo).' : 'Image too large (max 2 MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePersonal('photoDataUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: createId('exp'),
      role: '',
      company: '',
      period: '',
      location: '',
      description: '',
    };
    setCv((prev) => ({ ...prev, experiences: [newItem, ...prev.experiences] }));
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: string) => {
    setCv((prev) => ({
      ...prev,
      experiences: prev.experiences.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setCv((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((item) => item.id !== id),
    }));
  };

  const addEducation = () => {
    const newItem: EducationItem = {
      id: createId('edu'),
      degree: '',
      school: '',
      year: '',
      details: '',
    };
    setCv((prev) => ({ ...prev, education: [newItem, ...prev.education] }));
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    setCv((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setCv((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  const addLanguage = () => {
    const newItem: LanguageItem = {
      id: createId('lang'),
      name: '',
      level: '',
    };
    setCv((prev) => ({ ...prev, languages: [...prev.languages, newItem] }));
  };

  const updateLanguage = (id: string, field: keyof LanguageItem, value: string) => {
    setCv((prev) => ({
      ...prev,
      languages: prev.languages.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeLanguage = (id: string) => {
    setCv((prev) => ({
      ...prev,
      languages: prev.languages.filter((item) => item.id !== id),
    }));
  };

  const handleSkillsChange = (value: string) => {
    setSkillsText(value);
    const parsed = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setCv((prev) => ({ ...prev, skills: parsed }));
  };

  const handleInterestsChange = (value: string) => {
    setInterestsText(value);
    const parsed = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setCv((prev) => ({ ...prev, interests: parsed }));
  };

  const sections: { key: SectionKey; title: string; icon: React.ReactNode }[] = [
    { key: 'personal', title: t.personal, icon: <User className="w-4 h-4 text-[#f47b20]" /> },
    {
      key: 'experiences',
      title: t.experiences,
      icon: <Briefcase className="w-4 h-4 text-[#f47b20]" />,
    },
    {
      key: 'education',
      title: t.education,
      icon: <GraduationCap className="w-4 h-4 text-[#f47b20]" />,
    },
    { key: 'skills', title: t.skills, icon: <Wrench className="w-4 h-4 text-[#f47b20]" /> },
    {
      key: 'languages',
      title: t.languages,
      icon: <Languages className="w-4 h-4 text-[#f47b20]" />,
    },
    { key: 'interests', title: t.interests, icon: <Heart className="w-4 h-4 text-[#f47b20]" /> },
  ];

  return (
    <div className="space-y-3 pb-10">
      {sections.map(({ key, title, icon }) => {
        const isOpen = openSection === key;
        return (
          <div
            key={key}
            className="rounded-xl bg-white border border-slate-200/80 shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggleSection(key)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left font-semibold text-[#0a2a66] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {icon}
                <span>{title}</span>
              </span>
              {isOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {isOpen && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
                {key === 'personal' && (
                  <>
                    {/* Photo */}
                    <div className="flex items-center gap-3 pt-1">
                      {cv.personal.photoDataUrl ? (
                        <img
                          src={cv.personal.photoDataUrl}
                          alt="Profile"
                          className="w-14 h-14 rounded-full object-cover border border-slate-200"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                          <User className="w-5 h-5" />
                        </div>
                      )}
                      <div className="flex items-center gap-2 flex-wrap">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0a2a66] text-white text-xs font-medium cursor-pointer hover:bg-[#163d87] transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{t.uploadPhoto}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handlePhotoUpload}
                          />
                        </label>
                        {cv.personal.photoDataUrl && (
                          <button
                            type="button"
                            onClick={() => updatePersonal('photoDataUrl', '')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>{t.removePhoto}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        className={inputClass}
                        placeholder={t.fullName}
                        value={cv.personal.fullName}
                        onChange={(e) => updatePersonal('fullName', e.target.value)}
                      />
                      <input
                        className={inputClass}
                        placeholder={t.jobTitle}
                        value={cv.personal.jobTitle}
                        onChange={(e) => updatePersonal('jobTitle', e.target.value)}
                      />
                      <input
                        className={inputClass}
                        placeholder={t.phone}
                        value={cv.personal.phone}
                        onChange={(e) => updatePersonal('phone', e.target.value)}
                      />
                      <input
                        className={inputClass}
                        placeholder={t.email}
                        type="email"
                        value={cv.personal.email}
                        onChange={(e) => updatePersonal('email', e.target.value)}
                      />
                      <input
                        className={inputClass}
                        placeholder={t.location}
                        value={cv.personal.location}
                        onChange={(e) => updatePersonal('location', e.target.value)}
                      />
                      <input
                        className={inputClass}
                        placeholder={t.website}
                        value={cv.personal.website}
                        onChange={(e) => updatePersonal('website', e.target.value)}
                      />
                    </div>
                    <textarea
                      className={inputClass}
                      rows={4}
                      placeholder={t.summary}
                      value={cv.personal.summary}
                      onChange={(e) => updatePersonal('summary', e.target.value)}
                    />
                  </>
                )}

                {key === 'experiences' && (
                  <div className="space-y-3 pt-1">
                    {cv.experiences.map((exp) => (
                      <div
                        key={exp.id}
                        className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2.5"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeExperience(exp.id)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            className={inputClass}
                            placeholder={t.role}
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder={t.company}
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder={t.period}
                            value={exp.period}
                            onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder={t.location}
                            value={exp.location}
                            onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                          />
                        </div>
                        <textarea
                          className={inputClass}
                          rows={3}
                          placeholder={t.description}
                          value={exp.description}
                          onChange={(e) =>
                            updateExperience(exp.id, 'description', e.target.value)
                          }
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addExperience}
                      className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-[#0a2a66]/40 py-2.5 text-sm font-medium text-[#0a2a66] hover:bg-[#f4f7fc] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addExperience}</span>
                    </button>
                  </div>
                )}

                {key === 'education' && (
                  <div className="space-y-3 pt-1">
                    {cv.education.map((edu) => (
                      <div
                        key={edu.id}
                        className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2.5"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeEducation(edu.id)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            className={inputClass}
                            placeholder={t.degree}
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder={t.school}
                            value={edu.school}
                            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                          />
                        </div>
                        <input
                          className={inputClass}
                          placeholder={t.year}
                          value={edu.year}
                          onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                        />
                        <textarea
                          className={inputClass}
                          rows={2}
                          placeholder={t.details}
                          value={edu.details}
                          onChange={(e) => updateEducation(edu.id, 'details', e.target.value)}
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addEducation}
                      className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-[#0a2a66]/40 py-2.5 text-sm font-medium text-[#0a2a66] hover:bg-[#f4f7fc] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addEducation}</span>
                    </button>
                  </div>
                )}

                {key === 'skills' && (
                  <div className="space-y-2 pt-1">
                    <textarea
                      className={inputClass}
                      rows={3}
                      placeholder={t.skillsHint}
                      value={skillsText}
                      onChange={(e) => handleSkillsChange(e.target.value)}
                    />
                    <p className="text-xs text-slate-500">{t.skillsHint}</p>
                  </div>
                )}

                {key === 'languages' && (
                  <div className="space-y-2.5 pt-1">
                    {cv.languages.map((item) => (
                      <div key={item.id} className="flex items-center gap-2">
                        <input
                          className={inputClass}
                          placeholder={t.languageName}
                          value={item.name}
                          onChange={(e) => updateLanguage(item.id, 'name', e.target.value)}
                        />
                        <input
                          className={inputClass}
                          placeholder={t.level}
                          value={item.level}
                          onChange={(e) => updateLanguage(item.id, 'level', e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => removeLanguage(item.id)}
                          className="p-2 text-red-500 hover:text-red-700 cursor-pointer shrink-0"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addLanguage}
                      className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-[#0a2a66]/40 py-2.5 text-sm font-medium text-[#0a2a66] hover:bg-[#f4f7fc] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addLanguage}</span>
                    </button>
                  </div>
                )}

                {key === 'interests' && (
                  <div className="space-y-2 pt-1">
                    <textarea
                      className={inputClass}
                      rows={2}
                      placeholder={t.interestsHint}
                      value={interestsText}
                      onChange={(e) => handleInterestsChange(e.target.value)}
                    />
                    <p className="text-xs text-slate-500">{t.interestsHint}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
