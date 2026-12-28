import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import type { AppLang, CVData, DesignSettings } from '../../types/cv';
import { UI_LABELS } from '../../data/labels';
import { getBodyFontPt, getFontStack, parseBullets } from '../../utils/formatBullets';

interface TemplateProps {
  cv: CVData;
  lang: AppLang;
  design: DesignSettings;
}

export function CorporateTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;

  return (
    <div
      className="cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-800 shadow-[0_12px_40px_rgba(15,23,42,0.12)] flex flex-col overflow-hidden"
      style={{
        fontFamily: getFontStack(design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.42,
      }}
    >
      {/* Clean Top Header Band */}
      <header
        className="px-[14mm] py-[11mm] text-white flex items-center justify-between gap-6"
        style={{ backgroundColor: design.accentColor }}
      >
        <div className="flex-1 min-w-0">
          <h1 className="text-[22pt] font-bold tracking-tight leading-tight">
            {personal.fullName || 'Votre Nom'}
          </h1>
          {personal.jobTitle && (
            <p className="text-[10.5pt] text-white/85 mt-1 font-medium">{personal.jobTitle}</p>
          )}
        </div>
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className="w-[22mm] h-[22mm] rounded-full object-cover border-2 border-white/40 shrink-0"
          />
        )}
      </header>

      {/* Soft Sidebar + Crisp White Main */}
      <div className="grid grid-cols-[62mm_1fr] flex-1">
        <aside className="bg-[#f8fafc] border-r border-slate-200 px-6 py-7 space-y-6">
          <section className="space-y-2 text-[8.5pt] text-slate-600">
            {personal.phone && (
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span className="break-all">{personal.phone}</span>
              </div>
            )}
            {personal.email && (
              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span className="break-all">{personal.email}</span>
              </div>
            )}
            {personal.location && (
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span>{personal.location}</span>
              </div>
            )}
            {personal.website && (
              <div className="flex items-start gap-2">
                <Globe className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span className="break-all">{personal.website}</span>
              </div>
            )}
          </section>

          {skills.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b border-slate-200"
                style={{ color: design.accentColor }}
              >
                {t.skillsSection}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, idx) => (
                  <span
                    key={`${skill}-${idx}`}
                    className="text-[8pt] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b border-slate-200"
                style={{ color: design.accentColor }}
              >
                {t.languagesSection}
              </h2>
              <ul className="space-y-1.5 text-[8.75pt]">
                {languages.map((l) => (
                  <li key={l.id}>
                    <div className="font-semibold text-slate-800">{l.name}</div>
                    {l.level && <div className="text-[8pt] text-slate-500">{l.level}</div>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {interests.length > 0 && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8pt] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b border-slate-200"
                style={{ color: design.accentColor }}
              >
                {t.interestsSection}
              </h2>
              <p className="text-[8.5pt] text-slate-600 leading-relaxed">{interests.join(' · ')}</p>
            </section>
          )}
        </aside>

        <main className="px-8 py-7 space-y-6 bg-white">
          {personal.summary && (
            <section className="cv-page-break-avoid">
              <h2
                className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b border-slate-200"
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
                className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-3 border-b border-slate-200"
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
                      <p className="text-[8.75pt] font-medium" style={{ color: design.accentColor }}>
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
                className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-3 border-b border-slate-200"
                style={{ color: design.accentColor }}
              >
                {t.educationSection}
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <article key={edu.id} className="cv-page-break-avoid">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold text-slate-900 text-[9.75pt]">{edu.degree}</h3>
                      {edu.year && (
                        <span className="text-[8.25pt] text-slate-400 shrink-0 tabular-nums">
                          {edu.year}
                        </span>
                      )}
                    </div>
                    <p className="text-[8.75pt] font-medium" style={{ color: design.accentColor }}>
                      {edu.school}
                    </p>
                    {edu.details && (
                      <p className="text-[8.75pt] text-slate-600 mt-0.5">{edu.details}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
