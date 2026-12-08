import type { CVData } from "../../types/cv";
import CVPage from "./CVPage";

export default function TemplateEditorialBold({ data }: { data: CVData }) {
  const { contact, summary, experience, education, skills, customSections } =
    data;

  const accent = "#C9B5EE";

  const fullName = [contact.firstName, contact.lastName]
    .filter(Boolean)
    .join(" ");

  const nameSize = Math.min(
    38,
    Math.max(24, 1100 / Math.max(fullName.length, 1)),
  );

  const hasPhoto = Boolean(contact.photo);

  const contactItems = [
    contact.email ? { label: "e:", value: contact.email } : null,

    contact.phone ? { label: "p:", value: contact.phone } : null,

    contact.linkedin
      ? {
          label: "in:",
          value: contact.linkedin
            .replace(/^https?:\/\//, "")
            .replace(/^www\./, ""),
        }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  const sectionTitle =
    "mb-5 text-[14px] font-bold uppercase leading-tight tracking-[0.24em]";

  const smallTitle =
    "text-[10px] font-bold uppercase tracking-[0.14em] leading-[1.5]";

  return (
    <CVPage className="relative flex flex-col bg-white text-[#222222]">
      <div
        className="relative flex flex-col"
        style={{
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontSize: "11px",
          lineHeight: 1.5,
        }}
      >
        {/* =====================================
            CABECERA EDITORIAL
        ===================================== */}

        <header className="relative min-h-[304px]">
          {/* Columna decorativa de fondo */}
          {hasPhoto && (
            <div
              aria-hidden="true"
              className="absolute left-[17.5%] top-0 h-[304px] w-[16%]"
              style={{ backgroundColor: "#F0EDF4" }}
            />
          )}

          {/* Franja horizontal lila */}
          <div
            aria-hidden="true"
            className="absolute left-[3%] right-[6.5%] top-[193px] h-[52px]"
            style={{ backgroundColor: accent }}
          />

          {/* Línea vertical */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7%] top-[64px] w-px bg-[#222222]"
          />

          {/* Etiqueta vertical */}
          <div className="absolute left-[10%] top-[265px] z-20 origin-top-left -rotate-90">
            <span
              className="block text-[25px] font-medium leading-none tracking-[-0.06em]"
              style={{
                fontFamily:
                  "'Arial Narrow', 'Helvetica Neue', Arial, sans-serif",
              }}
            >
              RESUME
            </span>
          </div>

          {/* Fotografía */}
          {contact.photo && (
            <figure className="absolute left-[17.5%] top-[68px] z-10 h-[236px] w-[16%] overflow-hidden">
              <img
                src={contact.photo}
                alt="Fotografía de perfil"
                className="h-full w-full object-cover object-center grayscale"
              />
            </figure>
          )}

          {/* Nombre, profesión y contacto */}
          <div
            className={`relative z-20 flex min-h-[304px] min-w-0 flex-col pr-[7%] ${
              hasPhoto ? "ml-[37%]" : "ml-[19%]"
            }`}
          >
            {/* Nombre alineado sobre la franja */}
            <div className="flex min-h-[193px] items-end pb-[15px] pt-8">
              <h1
                className="min-w-0 break-words leading-[1.05] tracking-[-0.045em]"
                style={{
                  fontSize: `${nameSize}px`,
                }}
              >
                <span className="font-light">{contact.firstName}</span>

                {contact.firstName && contact.lastName && " "}

                <span className="font-bold">{contact.lastName}</span>
              </h1>
            </div>

            {/* Cargo dentro de la franja */}
            <div className="flex min-h-[52px] items-center py-2">
              {contact.jobTitle && (
                <p className="break-words text-[12px] font-medium uppercase leading-[1.5] tracking-[0.28em]">
                  {contact.jobTitle}
                </p>
              )}
            </div>

            {/* Información de contacto */}
            {contactItems.length > 0 && (
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-3 pt-[14px]">
                {contactItems.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex max-w-full min-w-0 items-baseline gap-1.5"
                  >
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="mr-1 shrink-0 text-[#999999]"
                      >
                        |
                      </span>
                    )}

                    <span className="shrink-0 text-[9px] font-bold">
                      {item.label}
                    </span>

                    <span className="min-w-0 break-all text-[9px] tracking-[0.02em] text-[#444444]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* =====================================
            PERFIL PROFESIONAL
        ===================================== */}

        {summary && (
          <section className="relative mx-[7%] mt-8">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 w-px bg-[#222222]"
            />

            <div
              className="border-l-[12px] py-2 pl-3"
              style={{ borderColor: accent }}
            >
              <p className="whitespace-pre-line break-words text-[11px] leading-[1.6] text-[#333333]">
                {summary}
              </p>
            </div>
          </section>
        )}

        {/* =====================================
            CONTENIDO PRINCIPAL
        ===================================== */}

        <div className="mx-[7%] mb-12 mt-12 grid grid-cols-[minmax(0,31fr)_minmax(0,69fr)] items-start gap-x-8">
          {/* =================================
              COLUMNA IZQUIERDA
          ================================= */}

          <aside className="min-w-0 space-y-8">
            {/* Habilidades */}
            {skills.length > 0 && (
              <section>
                <h2 className={sectionTitle}>Habilidades</h2>

                <h3 className={`${smallTitle} mb-3`}>Profesionales</h3>

                <ul className="space-y-2">
                  {skills.map((skill) => (
                    <li key={skill.id} className="flex items-baseline gap-3">
                      <span
                        aria-hidden="true"
                        className="relative -top-px h-[4px] w-[4px] shrink-0 rounded-full bg-[#222222]"
                      />

                      <span className="min-w-0 break-words text-[11px] text-[#444444]">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Educación */}
            {education.length > 0 && (
              <section>
                <h2 className={sectionTitle}>Educación</h2>

                {/* Línea de tiempo */}
                <div className="relative ml-[3px] border-l border-[#222222] pl-5">
                  {education.map((ed, index) => (
                    <article
                      key={ed.id}
                      className={`relative break-inside-avoid ${
                        index < education.length - 1 ? "pb-7" : "pb-1"
                      }`}
                    >
                      {/* Nodo de la línea de tiempo */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[24px] top-[4px] h-[7px] w-[7px] rounded-full bg-[#222222]"
                      />

                      {ed.endDate && (
                        <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                          {ed.endDate}
                        </p>
                      )}

                      <h3 className={`${smallTitle} break-words`}>
                        {ed.title}
                      </h3>

                      <p className="mt-1 break-words text-[10px] leading-[1.5] text-[#444444]">
                        {ed.institution}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Secciones personalizadas */}
            {customSections.map((cs) => (
              <section key={cs.id}>
                <h2 className={`${sectionTitle} break-words`}>{cs.title}</h2>

                <ul className="space-y-2">
                  {cs.items.map((item) => (
                    <li key={item.id} className="flex items-baseline gap-3">
                      <span
                        aria-hidden="true"
                        className="h-[4px] w-[4px] shrink-0 rounded-full bg-[#222222]"
                      />

                      <span className="min-w-0 break-words text-[11px] text-[#444444]">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </aside>

          {/* =================================
              COLUMNA DERECHA
          ================================= */}

          <main className="min-w-0">
            {experience.length > 0 && (
              <section>
                <h2 className={sectionTitle}>Experiencia</h2>

                <div className="space-y-6">
                  {experience.map((e) => (
                    <article key={e.id} className="min-w-0 break-inside-avoid">
                      {/* Periodo laboral */}
                      {(e.startDate || e.endDate) && (
                        <p className="mb-1 text-[10px] font-medium tracking-[0.16em] text-[#555555]">
                          {[e.startDate, e.endDate || "Presente"]
                            .filter(Boolean)
                            .join(" — ")}
                        </p>
                      )}

                      {/* Cargo y empresa */}
                      <h3 className={`${smallTitle} break-words`}>
                        {e.role}

                        {e.company && (
                          <span>
                            {" — "}
                            {e.company}
                          </span>
                        )}
                      </h3>

                      {/* Responsabilidades */}
                      {e.bullets.length > 0 && (
                        <ul className="mt-2 space-y-1">
                          {e.bullets.map((bullet, index) => (
                            <li
                              key={index}
                              className="flex items-baseline gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="h-[3px] w-[3px] shrink-0 rounded-full bg-[#333333]"
                              />

                              <span className="min-w-0 break-words text-[11px] leading-[1.5] text-[#444444]">
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </CVPage>
  );
}
