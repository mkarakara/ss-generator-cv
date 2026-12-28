import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import type { AppLang, CVData, DesignSettings } from '../../types/cv';
import { UI_LABELS } from '../../data/labels';
import { getBodyFontPt, getFontStack, parseBullets } from '../../utils/formatBullets';

interface TemplateProps {
  cv: CVData;
  lang: AppLang;
  design: DesignSettings;
}

export function MinimalTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;

  return (
    <div
      className="cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-800 shadow-[0_12px_40px_rgba(15,23,42,0.12)] px-[14mm] py-[14mm] flex flex-col gap-6"
      style={{
        fontFamily: getFontStack(design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.42,
      }}
    >
      {/* Clean White Header */}
      <header className="flex items-center gap-5 pb-5 border-b border-slate-200">
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className="w-[24mm] h-[24mm] rounded-full object-cover border border-slate-200 shrink-0"
          />
        )}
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
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2.5 text-[8.25pt] text-slate-500">
            {personal.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3 h-3 shrink-0" style={{ color: design.accentColor }} />
                {personal.phone}
              </span>
            )}
            {personal.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3 h-3 shrink-0" style={{ color: design.accentColor }} />
                {personal.email}
              </span>
            )}
            {personal.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3 h-3 shrink-0" style={{ color: design.accentColor }} />
                {personal.location}
              </span>
            )}
            {personal.website && (
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3 h-3 shrink-0" style={{ color: design.accentColor }} />
                {personal.website}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Airy 2-column grid with hairline divider */}
      <div className="grid grid-cols-[54mm_1fr] gap-7 flex-1">
        {/* Left Column */}
        <aside className="space-y-6 pr-5 border-r border-slate-200">
          {skills.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2.5"
                style={{ color: design.accentColor }}
              >
                {t.skillsSection}
              </h2>
              <ul className="space-y-1.5 text-[9pt] text-slate-700">
                {skills.map((skill, idx) => (
                  <li key={`${skill}-${idx}`} className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ backgroundColor: design.accentColor }}
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2.5"
                style={{ color: design.accentColor }}
              >
                {t.educationSection}
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <article key={edu.id}>
                    <h3 className="font-semibold text-slate-900 text-[9pt] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-[8.5pt] text-slate-600 mt-0.5">{edu.school}</p>
                    {edu.year && (
                      <p className="text-[8pt] text-slate-400 tabular-nums mt-0.5">{edu.year}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2.5"
                style={{ color: design.accentColor }}
              >
                {t.languagesSection}
              </h2>
              <ul className="space-y-1.5 text-[9pt]">
                {languages.map((l) => (
                  <li key={l.id}>
                    <div className="font-medium text-slate-900">{l.name}</div>
                    {l.level && <div className="text-[8pt] text-slate-500">{l.level}</div>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {interests.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2"
                style={{ color: design.accentColor }}
              >
                {t.interestsSection}
              </h2>
              <p className="text-[8.75pt] text-slate-600 leading-relaxed">
                {interests.join(' · ')}
              </p>
            </section>
          )}
        </aside>

        {/* Right Main Column */}
        <main className="space-y-6">
          {personal.summary && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-2"
                style={{ color: design.accentColor }}
              >
                {t.profileSection}
              </h2>
              <p className="text-slate-700 leading-relaxed">{personal.summary}</p>
            </section>
          )}

          {experiences.length > 0 && (
            <section>
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] mb-3"
                style={{ color: design.accentColor }}
              >
                {t.experienceSection}
              </h2>
              <div className="space-y-4">
                {experiences.map((exp) => {
                  const bullets = parseBullets(exp.description);
                  return (
                    <article key={exp.id} className="cv-page-break-avoid">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-semibold text-slate-900 text-[10pt]">{exp.role}</h3>
                        {exp.period && (
                          <span className="text-[8.25pt] text-slate-400 shrink-0 tabular-nums">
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
        </main>
      </div>
    </div>
  );
}
