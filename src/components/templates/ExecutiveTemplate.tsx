import type { AppLang, CVData, DesignSettings } from '../../types/cv';
import { UI_LABELS } from '../../data/labels';
import { getBodyFontPt, getFontStack, parseBullets } from '../../utils/formatBullets';

interface TemplateProps {
  cv: CVData;
  lang: AppLang;
  design: DesignSettings;
}

export function ExecutiveTemplate({ cv, lang, design }: TemplateProps) {
  const t = UI_LABELS[lang];
  const { personal, experiences, education, skills, languages, interests } = cv;
  const contactItems = [personal.phone, personal.email, personal.location, personal.website].filter(
    Boolean
  );

  return (
    <div
      className="cv-print-wrapper w-[210mm] min-h-[297mm] bg-white text-slate-800 shadow-[0_12px_40px_rgba(15,23,42,0.12)] px-[16mm] py-[14mm] flex flex-col gap-5"
      style={{
        fontFamily: getFontStack(design.font),
        fontSize: getBodyFontPt(design.fontSize),
        lineHeight: 1.42,
      }}
    >
      {/* Header */}
      <header className="flex items-start justify-between gap-6 pb-4 border-b border-slate-200">
        <div className="flex-1">
          <h1
            className="text-[23pt] font-bold tracking-tight leading-none"
            style={{ color: design.accentColor }}
          >
            {personal.fullName || 'Votre Nom'}
          </h1>
          {personal.jobTitle && (
            <p className="text-[11pt] font-medium text-slate-600 mt-1.5">{personal.jobTitle}</p>
          )}
          {contactItems.length > 0 && (
            <p className="text-[8.5pt] text-slate-500 mt-2.5 flex flex-wrap gap-x-2 gap-y-0.5">
              {contactItems.map((item, idx) => (
                <span key={idx}>
                  {idx > 0 && <span className="mr-2 text-slate-300">|</span>}
                  {item}
                </span>
              ))}
            </p>
          )}
        </div>
        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt={personal.fullName || 'Profile'}
            className="w-[22mm] h-[22mm] rounded-lg object-cover border border-slate-200 shrink-0"
          />
        )}
      </header>

      {/* Summary */}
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

      {/* Experience */}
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
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold text-slate-900 text-[10pt]">
                      {exp.role}
                      {exp.company && (
                        <span className="font-normal text-slate-500"> · {exp.company}</span>
                      )}
                    </h3>
                    {(exp.period || exp.location) && (
                      <span className="text-[8.5pt] text-slate-500 shrink-0 tabular-nums">
                        {[exp.period, exp.location].filter(Boolean).join(' | ')}
                      </span>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-slate-700 marker:text-slate-400">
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

      {/* Education */}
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
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-slate-900 text-[9.75pt]">
                    {edu.degree}
                    {edu.school && (
                      <span className="font-normal text-slate-500"> · {edu.school}</span>
                    )}
                  </h3>
                  {edu.year && (
                    <span className="text-[8.5pt] text-slate-500 shrink-0 tabular-nums">
                      {edu.year}
                    </span>
                  )}
                </div>
                {edu.details && <p className="text-[9pt] text-slate-600 mt-0.5">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills, Languages & Interests */}
      {(skills.length > 0 || languages.length > 0 || interests.length > 0) && (
        <div className="grid grid-cols-1 gap-3.5 pt-1 cv-page-break-avoid">
          {skills.length > 0 && (
            <section>
              <h2
                className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5 border-b border-slate-200"
                style={{ color: design.accentColor }}
              >
                {t.skillsSection}
              </h2>
              <p className="text-slate-700">{skills.join('  ·  ')}</p>
            </section>
          )}
          <div className="grid grid-cols-2 gap-6">
            {languages.length > 0 && (
              <section>
                <h2
                  className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5 border-b border-slate-200"
                  style={{ color: design.accentColor }}
                >
                  {t.languagesSection}
                </h2>
                <p className="text-slate-700">
                  {languages
                    .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
                    .join('  ·  ')}
                </p>
              </section>
            )}
            {interests.length > 0 && (
              <section>
                <h2
                  className="text-[8.5pt] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5 border-b border-slate-200"
                  style={{ color: design.accentColor }}
                >
                  {t.interestsSection}
                </h2>
                <p className="text-slate-700">{interests.join('  ·  ')}</p>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
