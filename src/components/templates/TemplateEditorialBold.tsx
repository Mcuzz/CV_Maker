import { CVData } from "../../types/cv";
import CVPage from "./CVPage";

export default function TemplateEditorialBold({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections } = data;

  return (
    <CVPage className="flex text-[12px] leading-relaxed">
      {/* Columna izquierda: nombre gigante + foto + contacto */}
      <div className="relative w-[38%] shrink-0 overflow-hidden bg-accent-soft p-6">
        <h1 className="font-display text-[40px] font-bold uppercase leading-[0.92] tracking-tight text-ink">
          {contact.firstName}
          <br />
          {contact.lastName}
        </h1>

        <div className="mt-6 space-y-1 text-[10px] text-ink/60">
          {contact.phone && <p>Tel: {contact.phone}</p>}
          {contact.email && <p>{contact.email}</p>}
          {contact.linkedin && <p>{contact.linkedin}</p>}
        </div>

        <p className="mt-8 font-display text-2xl italic leading-tight text-ink/80">
          {contact.jobTitle}
        </p>

        {contact.photo && (
          <img
            src={contact.photo}
            className="mt-8 aspect-[3/4] w-full object-cover grayscale"
            alt=""
          />
        )}
      </div>

      {/* Columna derecha: contenido */}
      <div className="flex-1 p-8">
        {summary && (
          <div className="mb-6 border-b border-ink/15 pb-6">
            <h2 className="label-tag mb-2">Sobre mí</h2>
            <p className="text-ink/70">{summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="label-tag mb-3">Experiencia</h2>
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id} className="flex justify-between gap-4">
                  <div>
                    <p className="font-semibold">{e.role}</p>
                    <p className="text-[10px] text-ink/40">{e.company}</p>
                    <ul className="mt-1 ml-4 list-disc space-y-0.5 text-ink/70">
                      {e.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[10px] text-ink/40">
                    {e.startDate} – {e.endDate || "Presente"}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="label-tag mb-3">Educación</h2>
            <div className="space-y-2">
              {education.map((ed) => (
                <div key={ed.id} className="flex justify-between gap-4">
                  <p className="font-semibold">
                    {ed.title} <span className="font-normal text-ink/50">— {ed.institution}</span>
                  </p>
                  <span className="shrink-0 text-[10px] text-ink/40">{ed.endDate}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-6">
            <h2 className="label-tag mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s.id} className="rounded-full bg-mist px-3 py-1 text-[11px]">
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {customSections.map((cs) => (
          <section key={cs.id} className="mb-6">
            <h2 className="label-tag mb-3">{cs.title}</h2>
            <ul className="ml-4 list-disc space-y-0.5 text-ink/70">
              {cs.items.map((it) => (
                <li key={it.id}>{it.text}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </CVPage>
  );
}