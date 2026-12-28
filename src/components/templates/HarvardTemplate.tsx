import type { AppLang, CVData, DesignSettings } from '../../types/cv';
import { UI_LABELS } from '../../data/labels';
import {
  getBodyFontPt,
  getDensityClasses,
  getFontStack,
  getPhotoShapeClass,
  parseBullets,
} from '../../utils/formatBullets';

interface TemplateProps {
  cv: CVData;
  lang: AppLang;
  design: DesignSettings;
}

export function HarvardTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;
  const contacts = [personal.location, personal.phone, personal.email, personal.website].filter(
    Boolean
  );

  return (
    <div
      className={`cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-[0_12px_40px_rgba(15,23,42,0.12)] px-[16mm] flex flex-col ${getDensityClasses(design.density)}`}
      style={{
        fontFamily: getFontStack(design.font === 'inter' ? 'lora' : design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.4,
      }}
    >
      {/* Centered Classic Header with Double Rule */}
      <header
        className="text-center pb-3.5 border-b-4 border-double"
        style={{ borderColor: design.accentColor }}
      >
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className={`w-[20mm] h-[20mm] object-cover mx-auto mb-2.5 border border-slate-300 ${getPhotoShapeClass(design.photoShape)}`}
          />
        )}
        <h1
          className="text-[22pt] font-bold tracking-tight"
          style={{ color: design.accentColor }}
        >
          {personal.fullName || 'Votre Nom'}
        </h1>
        {personal.jobTitle && (
          <p className="text-[10.5pt] italic text-slate-600 mt-0.5">{personal.jobTitle}</p>
        )}
        {contacts.length > 0 && (
          <p className="text-[8.5pt] text-slate-600 mt-2">{contacts.join('  •  ')}</p>
        )}
      </header>

      {personal.summary && (
        <section className="cv-page-break-avoid">
          <h2
            className="text-[9.5pt] font-bold uppercase tracking-[0.1em] pb-0.5 mb-2 border-b"
            style={{ color: design.accentColor, borderColor: design.accentColor }}
          >
            {t.profileSection}
          </h2>
          <p className="text-slate-800">{personal.summary}</p>
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h2
            className="text-[9.5pt] font-bold uppercase tracking-[0.1em] pb-0.5 mb-2.5 border-b"
            style={{ color: design.accentColor, borderColor: design.accentColor }}
          >
            {t.educationSection}
          </h2>
          <div className="space-y-2.5">
            {education.map((edu) => (
              <article key={edu.id} className="cv-page-break-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-slate-900">{edu.school || edu.degree}</h3>
                  {edu.year && <span className="text-[8.5pt] tabular-nums">{edu.year}</span>}
                </div>
                <p className="italic text-slate-700">{edu.degree}</p>
                {edu.details && <p className="text-[8.75pt] text-slate-600 mt-0.5">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {experiences.length > 0 && (
        <section>
          <h2
            className="text-[9.5pt] font-bold uppercase tracking-[0.1em] pb-0.5 mb-2.5 border-b"
            style={{ color: design.accentColor, borderColor: design.accentColor }}
          >
            {t.experienceSection}
          </h2>
          <div className="space-y-3.5">
            {experiences.map((exp) => {
              const bullets = parseBullets(exp.description);
              return (
                <article key={exp.id} className="cv-page-break-avoid">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-bold text-slate-900">{exp.company || exp.role}</h3>
                    {exp.period && <span className="text-[8.5pt] tabular-nums">{exp.period}</span>}
                  </div>
                  <div className="flex items-baseline justify-between gap-4 italic text-slate-700">
                    <span>{exp.role}</span>
                    {exp.location && <span className="text-[8.5pt]">{exp.location}</span>}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1 list-disc pl-5 space-y-0.5 text-slate-800">
                      {bullets.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {(skills.length > 0 || languages.length > 0 || interests.length > 0) && (
        <section className="cv-page-break-avoid space-y-1.5">
          <h2
            className="text-[9.5pt] font-bold uppercase tracking-[0.1em] pb-0.5 mb-2 border-b"
            style={{ color: design.accentColor, borderColor: design.accentColor }}
          >
            {t.skillsSection} & {t.languagesSection}
          </h2>
          {skills.length > 0 && (
            <p>
              <span className="font-bold">{t.skillsSection}:</span> {skills.join(', ')}
            </p>
          )}
          {languages.length > 0 && (
            <p>
              <span className="font-bold">{t.languagesSection}:</span>{' '}
              {languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', ')}
            </p>
          )}
          {interests.length > 0 && (
            <p>
              <span className="font-bold">{t.interestsSection}:</span> {interests.join(', ')}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
