import { type FC } from "react";

interface FlowStep {
  icon: FC<{ className?: string }>;
  label: string;
}

interface VisualFlowProps {
  steps: FlowStep[];
  className?: string;
}

function ArrowConnector() {
  return (
    <>
      {/* Desktop: horizontal arrow */}
      <div className="hidden md:flex items-center justify-center flex-shrink-0 px-2">
        <svg
          width="40"
          height="16"
          viewBox="0 0 40 16"
          fill="none"
          className="text-[#006828]/30"
        >
          <path
            d="M0 8h36M32 3l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {/* Mobile: vertical arrow */}
      <div className="flex md:hidden items-center justify-center flex-shrink-0 py-2">
        <svg
          width="16"
          height="32"
          viewBox="0 0 16 32"
          fill="none"
          className="text-[#006828]/30"
        >
          <path
            d="M8 0v28M3 24l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}

export function VisualFlow({ steps, className = "" }: VisualFlowProps) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center justify-center gap-3 md:gap-0 ${className}`}
    >
      {steps.map((step, i) => {
        const StepIcon = step.icon;

        return (
          <div key={i} className="flex flex-col md:flex-row items-center">
            {/* Step node */}
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-14 h-14 rounded-full bg-[#006828]/10 flex items-center justify-center flex-shrink-0 ring-1 ring-[#006828]/10">
                <StepIcon className="w-6 h-6 text-[#006828]" />
              </div>
              <span className="font-['Geist',sans-serif] text-xs font-semibold text-[#1c1c1c]/70 text-center whitespace-nowrap max-w-[110px]">
                {step.label}
              </span>
            </div>

            {/* Arrow between steps (not after last) */}
            {i < steps.length - 1 && <ArrowConnector />}
          </div>
        );
      })}
    </div>
  );
}
