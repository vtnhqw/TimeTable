"use client";
import { Check } from "lucide-react";
export type WizardStep =
  "upload" | "extracting" | "review" | "style" | "preview";
const steps = [
  { id: "upload", label: "Upload" },
  { id: "review", label: "Check classes" },
  { id: "style", label: "Customize" },
  { id: "preview", label: "Download" },
] as const;
export function StepIndicator({
  currentStep,
  onStepClick,
  canNavigateTo,
}: {
  currentStep: WizardStep;
  onStepClick: (step: WizardStep) => void;
  canNavigateTo: (step: WizardStep) => boolean;
}) {
  const active = steps.findIndex(
    (s) => s.id === (currentStep === "extracting" ? "upload" : currentStep),
  );
  return (
    <nav className="stepper numbered-stepper" aria-label="Wallpaper creation steps">
      {steps.map((step, i) => {
        return (
          <div className="step-item" key={step.id}>
            <button
              className={`step-button ${i === active ? "active" : ""} ${i < active ? "complete" : ""}`}
              aria-current={i === active ? "step" : undefined}
              disabled={!canNavigateTo(step.id)}
              onClick={() => onStepClick(step.id)}
            >
              <span className="step-icon" aria-hidden="true">
                {i < active ? <Check size={17} /> : i + 1}
              </span>
              <span>
                <small>STEP 0{i + 1}</small>
                <strong>{step.label}</strong>
              </span>
            </button>
            {i < 3 && <span className="step-connector" aria-hidden="true" />}
          </div>
        );
      })}
    </nav>
  );
}
