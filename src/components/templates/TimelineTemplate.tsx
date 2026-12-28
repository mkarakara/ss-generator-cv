import { Mail, Phone, MapPin, Globe } from 'lucide-react';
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

export function TimelineTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;

  return (
    <div
      className={`cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-800 shadow-[0_12px_40px_rgba(15,23,42,0.12)] px-[15mm] flex flex-col ${getDensityClasses(design.density)}`}
      style={{
        fontFamily: getFontStack(design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.42,
      }}
    >
      {/* Header with subtle left accent bar */}
      <header
        className="flex items-center justify-between gap-6 pl-4 border-l-4"
        style={{ borderColor: design.accentColor }}
      >
        <div className="flex-1 min-w-0">
          <h1
            className="text-[22pt] font-bold tracking-tight leading-tight"
            style={{ color: design.accentColor }}
          >
            {personal.fullName || 'Votre Nom'}
          </h1>
          {personal.jobTitle && (
            <p className="text-[10.5pt] font-medium text-slate-500 mt-1">{personal.jobTitle}</p>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[8.25pt] text-slate-500">
            {personal.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3" style={{ color: design.accentColor }} />
                {personal.phone}
              </span>
            )}
            {personal.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3" style={{ color: design.accentColor }} />
                {personal.email}
              </span>
            )}
            {personal.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" style={{ color: design.accentColor }} />
                {personal.location}
              </span>
            )}
            {personal.website && (
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3 h-3" style={{ color: design.accentColor }} />
                {personal.website}
              </span>
            )}
          </div>
        </div>
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className={`w-[22mm] h-[22mm] object-cover border border-slate-200 shrink-0 ${getPhotoShapeClass(design.photoShape)}`}
          />
        )}
      </header>

      {personal.summary && (
        <section className="cv-page-break-avoid bg-slate-50 rounded-lg px-4 py-3 text-slate-700">
          {personal.summary}
        </section>
      )}

      {experiences.length > 0 && (
        <section>
          <h2
            className="text-[8.5pt] font-bold uppercase tracking-[0.14em] mb-3.5"
            style={{ color: design.accentColor }}
          >
            {t.experienceSection}
          </h2>
          <div className="relative pl-5 border-l border-slate-200 space-y-4">
            {experiences.map((exp) => {
              const bullets = parseBullets(exp.description);
              return (
                <article key={exp.id} className="relative cv-page-break-avoid">
                  <span
                    className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white"
                    style={{ backgroundColor: design.accentColor }}
                  />
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold text-slate-900 text-[10pt]">{exp.role}</h3>
                    {exp.period && (
                      <span
                        className="text-[8pt] font-semibold px-2 py-0.5 rounded-full bg-slate-100 tabular-nums shrink-0"
                        style={{ color: design.accentColor }}
                      >
                        {exp.period}
                      </span>
                    )}
                  </div>
                  <p className="text-[8.75pt] text-slate-500 mt-0.5">
                    {[exp.company, exp.location].filter(Boolean).join(' · ')}
                  </p>
                  {bullets.length > 0 && (
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-slate-700 marker:text-slate-300">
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
        <section>
          <h2
            className="text-[8.5pt] font-bold uppercase tracking-[0.14em] mb-3.5"
            style={{ color: design.accentColor }}
          >
            {t.educationSection}
          </h2>
          <div className="relative pl-5 border-l border-slate-200 space-y-3">
            {education.map((edu) => (
              <article key={edu.id} className="relative cv-page-break-avoid">
                <span
                  className="absolute -left-[24px] top-1.5 w-2 h-2 rounded-full ring-4 ring-white bg-slate-300"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-slate-900 text-[9.75pt]">{edu.degree}</h3>
                  {edu.year && (
                    <span className="text-[8.25pt] text-slate-500 tabular-nums shrink-0">
                      {edu.year}
                    </span>
                  )}
                </div>
                <p className="text-[8.75pt] text-slate-500">{edu.school}</p>
                {edu.details && <p className="text-[8.5pt] text-slate-600 mt-0.5">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-6 pt-2 border-t border-slate-200 cv-page-break-avoid">
        {skills.length > 0 && (
          <section>
            <h2
              className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2"
              style={{ color: design.accentColor }}
            >
              {t.skillsSection}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s, idx) => (
                <span
                  key={`${s}-${idx}`}
                  className="text-[8pt] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
        <div className="space-y-3">
          {languages.length > 0 && (
            <section>
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-1.5"
                style={{ color: design.accentColor }}
              >
                {t.languagesSection}
              </h2>
              <p className="text-[8.75pt] text-slate-700">
                {languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(' · ')}
              </p>
            </section>
          )}
          {interests.length > 0 && (
            <section>
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-1"
                style={{ color: design.accentColor }}
              >
                {t.interestsSection}
              </h2>
              <p className="text-[8.75pt] text-slate-600">{interests.join(' · ')}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
