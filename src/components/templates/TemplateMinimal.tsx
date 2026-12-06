import { ReactNode } from "react";
import { CVData } from "../../types/cv";
import CVPage from "./CVPage";

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const LABELS = {
  es: { experience: "Experiencia", education: "Educación", skills: "Habilidades", present: "Presente" },
  en: { experience: "Experience", education: "Education", skills: "Skills", present: "Present" },
};

export default function TemplateMinimal({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections, language } = data;
  const t = LABELS[language] ?? LABELS.es;
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();

  return (
    <CVPage className="p-10">
      <div
        className="text-[12px] leading-[1.35] text-ink"
        style={{ fontFamily: FONT, letterSpacing: "-0.015em" }}
      >
        {/* Encabezado de contacto */}
        <div className="grid grid-cols-3 border-b border-ink pb-1.5">
          <span className="text-left">{contact.phone}</span>
          <span className="text-center">{contact.email}</span>
          <span className="text-right">{contact.website || contact.linkedin}</span>
        </div>

        {/* Nombre + profesión (abajo-izquierda) y foto (derecha) */}
        <div
          className={`flex items-end justify-between gap-6 border-b border-ink pb-3 pt-8 ${
            contact.photo ? "" : "min-h-[110px]"
          }`}
        >
          <div>
            <h1 className="text-[34px] font-normal leading-none">{fullName || "Nombre Apellido"}</h1>
            <p className="mt-1.5 text-[17px] leading-none text-ink/40">{contact.jobTitle}</p>
          </div>
          {contact.photo && (
            <img src={contact.photo} alt="" className="h-[236px] w-[176px] shrink-0 object-cover" />
          )}
        </div>

        {summary && <p className="max-w-[100%] pt-4 text-ink/70">{summary}</p>}

        {/* Experiencia: 2 columnas */}
        {experience.length > 0 && (
          <section>
            <p className="pt-1.5 text-ink/40">{t.experience}</p>
            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-7">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex justify-between gap-3 text-[11px] text-ink/40">
                    <span>
                      {e.startDate} – {e.endDate || t.present}
                    </span>
                    <span className="text-right">{e.location}</span>
                  </div>
                  <div className="mt-0.5 flex items-baseline justify-between gap-3">
                    <p className="text-[17px] leading-tight">{e.role}</p>
                    <p className="max-w-[45%] text-right">{e.company}</p>
                  </div>
                  {e.bullets.length > 0 && (
                    <ul className="mt-2 ml-4 list-disc space-y-0.5">
                      {e.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Educación + Skills: 2 columnas, cada una con su línea */}
        {(education.length > 0 || skills.length > 0) && (
          <div className="mt-9 grid grid-cols-2 gap-x-8">
            <Column title={t.education}>
              <div className="space-y-4">
                {education.map((ed) => {
                  const dates = [ed.startDate, ed.endDate].filter(Boolean).join(" – ");
                  return (
                    <div key={ed.id}>
                      <div className="flex justify-between gap-3 text-[11px] text-ink/40">
                        <span>{dates}</span>
                        <span className="text-right">{ed.location}</span>
                      </div>
                      <div className="mt-0.5 flex items-baseline justify-between gap-3">
                        <p className="text-[17px] leading-tight">{ed.title}</p>
                        <p className="max-w-[45%] text-right">{ed.institution}</p>
                      </div>
                      {ed.description && <p className="mt-1 text-ink/70">{ed.description}</p>}
                    </div>
                  );
                })}
              </div>
            </Column>

            <Column title={t.skills}>
              <div className="grid grid-cols-3 gap-x-4 gap-y-1.5">
                {skills.map((s) => (
                  <span key={s.id}>{s.name}</span>
                ))}
              </div>
            </Column>
          </div>
        )}

        {/* Secciones personalizadas, con el mismo estilo de columna */}
        {customSections.length > 0 && (
          <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-8">
            {customSections.map((cs) => (
              <Column key={cs.id} title={cs.title}>
                <ul className="space-y-1">
                  {cs.items.map((it) => (
                    <li key={it.id}>{it.text}</li>
                  ))}
                </ul>
              </Column>
            ))}
          </div>
        )}
      </div>
    </CVPage>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-ink">
      <p className="pt-1.5 text-ink/40">{title}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}