import { CVData } from "../../types/cv";
import CVPage from "./CVPage";

export default function TemplateSidebarColor({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections } = data;

  return (
    <CVPage className="flex text-[12px] leading-relaxed">
      {/* Sidebar oscura con foto grande */}
      <aside className="flex w-[34%] shrink-0 flex-col bg-ink text-paper">
        {contact.photo ? (
          <img src={contact.photo} className="aspect-square w-full object-cover grayscale" alt="" />
        ) : (
          <div className="aspect-square w-full bg-ink/60" />
        )}

        <div className="flex flex-1 flex-col gap-6 p-6">
          <div>
            <h1 className="font-display text-2xl leading-tight">
              {contact.firstName}
              <br />
              {contact.lastName}
            </h1>
            <p className="mt-1 text-[11px] text-accent">{contact.jobTitle}</p>
          </div>

          <div className="space-y-1 border-t border-paper/20 pt-4 text-[10px] text-paper/70">
            {contact.email && <p>{contact.email}</p>}
            {contact.phone && <p>{contact.phone}</p>}
            {contact.city && <p>{contact.city}</p>}
            {contact.linkedin && <p>{contact.linkedin}</p>}
          </div>

          {skills.length > 0 && (
            <div className="border-t border-paper/20 pt-4">
              <h2 className="mb-2 text-[10px] uppercase tracking-wider text-accent">Skills</h2>
              <ul className="space-y-1 text-paper/80">
                {skills.map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-8">
        {summary && <p className="mb-6 text-ink/70">{summary}</p>}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink">
              Experience
            </h2>
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex justify-between font-semibold">
                    <span>{e.role}</span>
                    <span className="text-[10px] font-normal text-ink/40">
                      {e.startDate} – {e.endDate || "Presente"}
                    </span>
                  </div>
                  <p className="text-[10px] text-ink/40">{e.company}</p>
                  <ul className="mt-1 ml-4 list-disc space-y-0.5 text-ink/70">
                    {e.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink">
              Education
            </h2>
            <div className="space-y-2">
              {education.map((ed) => (
                <div key={ed.id} className="flex justify-between">
                  <span className="font-semibold">
                    {ed.title} <span className="font-normal text-ink/50">— {ed.institution}</span>
                  </span>
                  <span className="text-[10px] text-ink/40">{ed.endDate}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {customSections.map((cs) => (
          <section key={cs.id} className="mb-6">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink">
              {cs.title}
            </h2>
            <ul className="ml-4 list-disc space-y-0.5 text-ink/70">
              {cs.items.map((it) => (
                <li key={it.id}>{it.text}</li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </CVPage>
  );
}