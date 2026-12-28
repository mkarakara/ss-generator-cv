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

export function SwissTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;
  const contacts = [personal.phone, personal.email, personal.location, personal.website].filter(
    Boolean
  );

  return (
    <div
      className={`cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-[0_12px_40px_rgba(15,23,42,0.12)] px-[15mm] flex flex-col ${getDensityClasses(design.density)}`}
      style={{
        fontFamily: getFontStack(design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.42,
      }}
    >
      {/* Bold Swiss Header */}
      <header className="flex items-end justify-between gap-6 pb-5 border-b-2 border-slate-900">
        <div>
          <h1
            className="text-[24pt] font-extrabold tracking-tight leading-none"
            style={{ color: design.accentColor }}
          >
            {personal.fullName || 'Votre Nom'}
          </h1>
          {personal.jobTitle && (
            <p className="text-[10.5pt] font-medium text-slate-600 mt-1.5">{personal.jobTitle}</p>
          )}
        </div>
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className={`w-[20mm] h-[20mm] object-cover border border-slate-200 shrink-0 ${getPhotoShapeClass(design.photoShape)}`}
          />
        )}
      </header>

      {/* Contact row */}
      {contacts.length > 0 && (
        <div className="grid grid-cols-[40mm_1fr] gap-6 pb-3 border-b border-slate-200 text-[8.5pt]">
          <div className="font-bold uppercase tracking-[0.12em] text-slate-400">Contact</div>
          <div className="text-slate-700 flex flex-wrap gap-x-4 gap-y-0.5">
            {contacts.map((c, idx) => (
              <span key={idx}>{c}</span>
            ))}
          </div>
        </div>
      )}

      {personal.summary && (
        <section className="grid grid-cols-[40mm_1fr] gap-6 pb-3 border-b border-slate-200 cv-page-break-avoid">
          <h2
            className="text-[8pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: design.accentColor }}
          >
            {t.profileSection}
          </h2>
          <p className="text-slate-700">{personal.summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="grid grid-cols-[40mm_1fr] gap-6 pb-3 border-b border-slate-200">
          <h2
            className="text-[8pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: design.accentColor }}
          >
            {t.experienceSection}
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => {
              const bullets = parseBullets(exp.description);
              return (
                <article key={exp.id} className="cv-page-break-avoid">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-bold text-slate-900">{exp.role}</h3>
                    {exp.period && (
                      <span className="text-[8.25pt] text-slate-500 tabular-nums shrink-0">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  <p className="text-[8.75pt] text-slate-500">
                    {[exp.company, exp.location].filter(Boolean).join(' · ')}
                  </p>
                  {bullets.length > 0 && (
                    <ul className="mt-1 list-disc pl-4 space-y-0.5 text-slate-700">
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

      {education.length > 0 && (
        <section className="grid grid-cols-[40mm_1fr] gap-6 pb-3 border-b border-slate-200">
          <h2
            className="text-[8pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: design.accentColor }}
          >
            {t.educationSection}
          </h2>
          <div className="space-y-2.5">
            {education.map((edu) => (
              <article key={edu.id} className="cv-page-break-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                  {edu.year && (
                    <span className="text-[8.25pt] text-slate-500 tabular-nums shrink-0">
                      {edu.year}
                    </span>
                  )}
                </div>
                <p className="text-[8.75pt] text-slate-600">{edu.school}</p>
                {edu.details && <p className="text-[8.5pt] text-slate-500">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="grid grid-cols-[40mm_1fr] gap-6 pb-3 border-b border-slate-200 cv-page-break-avoid">
          <h2
            className="text-[8pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: design.accentColor }}
          >
            {t.skillsSection}
          </h2>
          <p className="text-slate-700">{skills.join('  ·  ')}</p>
        </section>
      )}

      {(languages.length > 0 || interests.length > 0) && (
        <section className="grid grid-cols-[40mm_1fr] gap-6 cv-page-break-avoid">
          <h2
            className="text-[8pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: design.accentColor }}
          >
            {t.languagesSection}
          </h2>
          <div className="space-y-2">
            {languages.length > 0 && (
              <p className="text-slate-700">
                {languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join('  ·  ')}
              </p>
            )}
            {interests.length > 0 && (
              <p className="text-[8.75pt] text-slate-500">
                <span className="font-semibold text-slate-700">{t.interestsSection}:</span>{' '}
                {interests.join(', ')}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
