import { CVData } from "../../types/cv";
import CVPage from "./CVPage";

export default function TemplateMinimal({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections } = data;

  return (
    <CVPage className="p-12 text-[12px] leading-relaxed">
      {/* Barra de contacto superior */}
      <div className="mb-8 flex flex-wrap justify-between gap-2 text-[10px] uppercase tracking-wider text-ink/50">
        {contact.phone && <span>{contact.phone}</span>}
        {contact.email && <span>{contact.email}</span>}
        {contact.website && <span>{contact.website}</span>}
      </div>

      <div className="mb-8 flex items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-4xl leading-none">
            {contact.firstName} <span className="font-semibold">{contact.lastName}</span>
          </h1>
          <p className="mt-2 text-sm text-ink/50">{contact.jobTitle}</p>
        </div>
        {contact.photo && (
          <img src={contact.photo} className="h-32 w-24 shrink-0 object-cover" alt="" />
        )}
      </div>

      {summary && <p className="mb-8 border-t border-ink/15 pt-5 text-ink/70">{summary}</p>}

      {experience.length > 0 && (
        <Section title="Experience">
          <div className="space-y-4">
            {experience.map((e) => (
              <div key={e.id} className="grid grid-cols-[100px_1fr] gap-4">
                <p className="text-[10px] text-ink/40">
                  {e.startDate} – {e.endDate || "Presente"}
                </p>
                <div>
                  <p className="font-semibold">
                    {e.role} <span className="font-normal text-ink/50">— {e.company}</span>
                  </p>
                  <ul className="mt-1 ml-4 list-disc space-y-0.5 text-ink/70">
                    {e.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education">
          <div className="space-y-2">
            {education.map((ed) => (
              <div key={ed.id} className="grid grid-cols-[100px_1fr] gap-4">
                <p className="text-[10px] text-ink/40">{ed.endDate}</p>
                <p className="font-semibold">
                  {ed.title} <span className="font-normal text-ink/50">— {ed.institution}</span>
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <div className="grid grid-cols-2 gap-8">
        {skills.length > 0 && (
          <Section title="Skills">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-ink/70">
              {skills.map((s) => (
                <span key={s.id}>{s.name}</span>
              ))}
            </div>
          </Section>
        )}

        {customSections.map((cs) => (
          <Section key={cs.id} title={cs.title}>
            <ul className="space-y-0.5 text-ink/70">
              {cs.items.map((it) => (
                <li key={it.id}>{it.text}</li>
              ))}
            </ul>
          </Section>
        ))}
      </div>
    </CVPage>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="mb-2 border-t border-ink/15 pt-2 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
        {title}
      </h2>
      {children}
    </div>
  );
}