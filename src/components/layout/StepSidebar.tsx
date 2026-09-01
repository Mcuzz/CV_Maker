import { useCVStore } from "../../store/useCVStore";
import { STEP_LABELS } from "../../types/cv";

export default function StepSidebar() {
  const { currentStep, setStep, data, resetAll } = useCVStore();

  return (
    <aside className="flex h-full w-full flex-col border-r border-line px-6 py-8 lg:w-64 lg:shrink-0">
      <div className="mb-10">
        <p className="italic font-display text-lg leading-tight">CV_Maker</p>
        <p className="label-tag mt-1">
          {data.contact.firstName || data.contact.lastName
            ? `${data.contact.firstName} ${data.contact.lastName}`.trim()
            : "sin nombre aún"}
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {STEP_LABELS.map((label, i) => {
          const isActive = i === currentStep;
          const isDone = i < currentStep;
          return (
            <button
              key={label}
              onClick={() => setStep(i)}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors
                ${isActive ? "bg-accent-soft text-accent font-semibold" : "text-ink/60 hover:bg-mist hover:text-ink"}`}
            >
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold
                  ${
                    isActive
                      ? "bg-accent text-paper"
                      : isDone
                      ? "bg-ink text-paper"
                      : "border border-ink/20 text-ink/40"
                  }`}
              >
                {isDone ? "✓" : i + 1}
              </span>
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-10 border-t border-line pt-5">
        <button
          onClick={() => {
            if (confirm("¿Seguro? Esto borra todo tu progreso.")) resetAll();
          }}
          className="label-tag hover:text-ink transition-colors"
        >
          Reiniciar proyecto
        </button>
      </div>
    </aside>
  );
}
