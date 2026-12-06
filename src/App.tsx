import { useCVStore } from "./store/useCVStore";
import StepSidebar from "./components/layout/StepSidebar";
import PreviewPanel from "./components/layout/PreviewPanel";
import Step1Contact from "./components/steps/Step1Contact";
import Step2Experience from "./components/steps/Step2Experience";
import Step3Education from "./components/steps/Step3Education";
import Step4Skills from "./components/steps/Step4Skills";
import Step5Summary from "./components/steps/Step5Summary";
import Step6CustomSections from "./components/steps/Step6CustomSections";
import Step7Review from "./components/steps/Step7Review";

const steps = [
  Step1Contact,
  Step2Experience,
  Step3Education,
  Step4Skills,
  Step5Summary,
  Step6CustomSections,
  Step7Review,
];

export default function App() {
  const currentStep = useCVStore((s) => s.currentStep);
  const CurrentStepComponent = steps[currentStep];
  const isReview = currentStep === steps.length - 1;

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <StepSidebar />

      <main className="min-w-0 flex-1 px-6 py-10 lg:px-10">
        {isReview ? (
          <CurrentStepComponent />
        ) : (
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
            {/* Formulario: ancho fijo y cómodo */}
            <div className="min-w-0 lg:w-[480px] lg:shrink-0">
              <CurrentStepComponent />
            </div>

            {/* Vista previa: ocupa todo el espacio restante */}
            <div className="min-w-0 flex-1">
              <PreviewPanel />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}