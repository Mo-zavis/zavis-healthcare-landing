import { type FC, useState, useEffect, useRef } from "react";

interface HubPartner {
  icon: FC<{ className?: string }>;
  label: string;
  color: string;
}

interface IntegrationHubProps {
  partners: HubPartner[];
  className?: string;
}

const DASH_FLOW_KEYFRAMES = `
@keyframes dashFlow {
  to { stroke-dashoffset: -20; }
}
`;

export function IntegrationHub({ partners, className = "" }: IntegrationHubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(400);

  useEffect(() => {
    function handleResize() {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setSize(Math.min(width, 480));
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const center = size / 2;
  const radius = size < 360 ? size * 0.32 : size * 0.35;
  const partnerCircleRadius = size < 360 ? 22 : 28;
  const centerCircleRadius = size < 360 ? 28 : 36;
  const angleStep = (2 * Math.PI) / partners.length;
  const startAngle = -Math.PI / 2; // Start from top

  return (
    <div ref={containerRef} className={`relative w-full max-w-[480px] mx-auto ${className}`}>
      <style>{DASH_FLOW_KEYFRAMES}</style>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="w-full h-auto"
      >
        {/* Connection lines */}
        {partners.map((partner, i) => {
          const angle = startAngle + i * angleStep;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return (
            <line
              key={`line-${i}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke={partner.color}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeOpacity="0.35"
              style={{
                animation: "dashFlow 1.5s linear infinite",
              }}
            />
          );
        })}

        {/* Center circle */}
        <circle cx={center} cy={center} r={centerCircleRadius} fill="#006828" />
        <text
          x={center}
          y={center}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff"
          fontSize={centerCircleRadius * 0.65}
          fontWeight="600"
          fontFamily="'Bricolage Grotesque', sans-serif"
        >
          Z
        </text>

        {/* Partner nodes */}
        {partners.map((partner, i) => {
          const angle = startAngle + i * angleStep;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          const PartnerIcon = partner.icon;

          return (
            <g key={`partner-${i}`}>
              {/* Outer ring */}
              <circle
                cx={x}
                cy={y}
                r={partnerCircleRadius + 2}
                fill="none"
                stroke={partner.color}
                strokeWidth="1"
                strokeOpacity="0.15"
              />
              {/* Background circle */}
              <circle cx={x} cy={y} r={partnerCircleRadius} fill="#fff" />
              {/* Icon — rendered via foreignObject for React component support */}
              <foreignObject
                x={x - partnerCircleRadius * 0.5}
                y={y - partnerCircleRadius * 0.5}
                width={partnerCircleRadius}
                height={partnerCircleRadius}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PartnerIcon
                    className={`w-full h-full`}
                  />
                </div>
              </foreignObject>
              {/* Label */}
              <text
                x={x}
                y={y + partnerCircleRadius + 14}
                textAnchor="middle"
                fill="#1c1c1c"
                fontSize={size < 360 ? 9 : 11}
                fontWeight="500"
                fontFamily="'Geist', sans-serif"
                opacity="0.7"
              >
                {partner.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
