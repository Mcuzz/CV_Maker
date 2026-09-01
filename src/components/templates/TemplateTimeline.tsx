import { CVData } from "../../types/cv";
import CVPage from "./CVPage";

export default function TemplateTimeline({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections } = data;

  return (
    <CVPage className="p-12 text-[12px] leading-relaxed">
      <div className="mb-6 border-b-2 border-ink pb-4">
        <h1 className="font-display text-4xl italic leading-none">
          {contact.firstName} {contact.lastName}
        </h1>
        <p className="mt-2 text-[12px] font-medium uppercase tracking-widest text-accent">
          {contact.jobTitle}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 text-[10px] text-ink/50">
          {contact.email && <span>{contact.email}</span>}
          {contact.phone && <span>{contact.phone}</span>}
          {contact.city && <span>{contact.city}</span>}
        </div>
      </div>

      {summary && <p className="mb-6 text-ink/70">{summary}</p>}

      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="label-tag mb-3">Trayectoria</h2>
          <div className="relative ml-1.5 border-l border-ink/20 pl-5">
            {experience.map((e) => (
              <div key={e.id} className="relative mb-4">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <div className="flex justify-between font-semibold">
                  <span>
                    {e.role} · {e.company}
                  </span>
                  <span className="text-[10px] font-normal text-ink/40">
                    {e.startDate} – {e.endDate || "Presente"}
                  </span>
                </div>
                <ul className="mt-1 ml-4 list-disc space-y-0.5 text-ink/70">
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="label-tag mb-3">Educación</h2>
          {education.map((ed) => (
            <div key={ed.id} className="mb-1.5 flex justify-between">
              <span className="font-semibold">
                {ed.title} <span className="font-normal text-ink/50">— {ed.institution}</span>
              </span>
              <span className="text-[10px] text-ink/40">{ed.endDate}</span>
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="label-tag mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s.id} className="rounded border border-ink/20 px-2.5 py-1 text-[11px]">
                {s.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {customSections.map((cs) => (
        <div key={cs.id} className="mb-6">
          <h2 className="label-tag mb-3">{cs.title}</h2>
          <ul className="ml-4 list-disc space-y-0.5 text-ink/70">
            {cs.items.map((it) => (
              <li key={it.id}>{it.text}</li>
            ))}
          </ul>
        </div>
      ))}
    </CVPage>
  );
}