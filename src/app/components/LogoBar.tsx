import { type FC } from "react";

interface LogoBarProps {
  logos: { icon: FC<{ className?: string }>; name: string }[];
  title?: string;
  className?: string;
}

export function LogoBar({ logos, title, className = "" }: LogoBarProps) {
  return (
    <div
      className={`bg-white/50 rounded-2xl px-6 sm:px-8 py-5 sm:py-6 ring-1 ring-black/5 ${className}`}
    >
      {title && (
        <p className="font-['Geist',sans-serif] text-xs font-medium uppercase tracking-widest text-black/40 text-center mb-5">
          {title}
        </p>
      )}
      <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-10 lg:gap-14 overflow-x-auto flex-nowrap scrollbar-hide pb-1">
        {logos.map((logo) => {
          const LogoIcon = logo.icon;
          return (
            <div
              key={logo.name}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 opacity-60 hover:opacity-100 transition-all duration-300 cursor-default"
              title={logo.name}
            >
              <LogoIcon className="h-10 w-auto" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
