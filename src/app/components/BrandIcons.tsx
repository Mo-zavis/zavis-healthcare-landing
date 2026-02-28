import { type FC, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

// ─── Messaging & Social Channels ─────────────────────────────────

export const WhatsAppIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M12 2C6.477 2 2 6.477 2 12c0 1.82.487 3.53 1.338 5.002L2 22l5.233-1.236A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
      fill="#25D366"
    />
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.296-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.174-.297-.019-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
      fill="#fff"
    />
  </svg>
);

export const InstagramIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#E4405F" />
    <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="1.5" fill="none" />
    <circle cx="17.5" cy="6.5" r="1.25" fill="#fff" />
    <rect
      x="5"
      y="5"
      width="14"
      height="14"
      rx="3"
      stroke="#fff"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

export const FacebookIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path
      d="M15.5 8.5h-2A1.5 1.5 0 0012 10v2h3l-.5 3h-2.5v5.5a8 8 0 01-3 0V15H7v-3h2v-2a3.5 3.5 0 013.5-3.5h3v2z"
      fill="#fff"
    />
  </svg>
);

export const LinkedInIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2" />
    <path
      d="M7.5 10v7M7.5 7v.01M10.5 17v-4.5a2 2 0 014 0V17M10.5 10v7"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SnapchatIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M12 2.5c2.5 0 4.5 1.2 5.2 3.8.3 1.1.1 3-.1 4.2.8.4 1.7.6 1.9 1.2.2.5-.3.9-1.3 1.2-.3.1-.7.2-.9.3.5 1.5 1.8 2.8 3.2 3.3.4.2.5.5.1.8-1 .8-2.5 1.2-3.4 1.3-.1.3-.2.8-.5 1.1-.3.3-.9.3-1.5.3-.7 0-1.2-.1-1.8.3-.8.6-1.5 1.5-2.9 1.5s-2.1-.9-2.9-1.5c-.6-.4-1.1-.3-1.8-.3-.6 0-1.2 0-1.5-.3-.3-.3-.4-.8-.5-1.1-.9-.1-2.4-.5-3.4-1.3-.4-.3-.3-.6.1-.8 1.4-.5 2.7-1.8 3.2-3.3-.2-.1-.6-.2-.9-.3-1-.3-1.5-.7-1.3-1.2.2-.6 1.1-.8 1.9-1.2-.2-1.2-.4-3.1-.1-4.2C7.5 3.7 9.5 2.5 12 2.5z"
      fill="#FFFC00"
      stroke="#1c1c1c"
      strokeWidth="0.5"
    />
  </svg>
);

export const TikTokIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#010101" />
    <path
      d="M16.5 6.5A3.5 3.5 0 0013 3h-2v11a2.5 2.5 0 11-1.75-2.38V9.5A4.5 4.5 0 1013 14V8.5a5.5 5.5 0 003.5 1.25V7.5"
      fill="#fff"
    />
  </svg>
);

export const TelegramIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#26A5E4" />
    <path
      d="M6.5 11.5l10-4.5-1.5 10-3.5-2.5-2 2.5-.5-3.5-2.5-2z"
      fill="#fff"
    />
    <path d="M10.5 14.5l-.5 3 2-2.5" fill="#C8DAEA" />
    <path d="M10.5 14.5l5-4.5-6 3.5" fill="#A9C9DD" />
  </svg>
);

export const SMSIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H7l-4 4V6a2 2 0 012-2z"
      fill="#006828"
    />
    <circle cx="8" cy="11" r="1" fill="#fff" />
    <circle cx="12" cy="11" r="1" fill="#fff" />
    <circle cx="16" cy="11" r="1" fill="#fff" />
  </svg>
);

export const WebChatIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle
      cx="12"
      cy="10"
      r="7"
      stroke="#006828"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M2 10a10 10 0 0020 0"
      stroke="#006828"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M12 3v14M3.5 10h17"
      stroke="#006828"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M15 17l2 4.5L21 19"
      fill="#006828"
      stroke="#006828"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── EMR / Healthcare Partners ───────────────────────────────────

// Practo — deep blue wordmark with orange dots flanking
export const PractoIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 80 32" className={className} fill="none" {...props}>
    <circle cx="3" cy="22" r="3" fill="#FF5722" />
    <circle cx="77" cy="22" r="3" fill="#FF5722" />
    <text
      x="40"
      y="24"
      textAnchor="middle"
      fill="#1A237E"
      fontSize="22"
      fontWeight="800"
      fontFamily="'Arial', sans-serif"
      letterSpacing="-0.5"
    >
      practo
    </text>
  </svg>
);

// MeDAS — geometric diamond mark + wordmark
export const MeDASIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 80 36" className={className} fill="none" {...props}>
    {/* Geometric arrow/diamond mark */}
    <path d="M8 2l6 10H2L8 2z" fill="#333" />
    <path d="M8 12l-4 4h8l-4-4z" fill="#555" />
    {/* MeDAS wordmark with @ replacing e */}
    <text
      x="40"
      y="32"
      textAnchor="middle"
      fill="#333"
      fontSize="18"
      fontWeight="700"
      fontFamily="'Arial', sans-serif"
      letterSpacing="1"
    >
      M@DAS
    </text>
  </svg>
);

// Unite — "unite+" wordmark, clean and modern
export const UniteIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 80 32" className={className} fill="none" {...props}>
    <text
      x="34"
      y="24"
      textAnchor="middle"
      fill="#1c1c1c"
      fontSize="22"
      fontWeight="300"
      fontFamily="'Arial', sans-serif"
      letterSpacing="1"
    >
      unite
    </text>
    <text
      x="64"
      y="16"
      textAnchor="middle"
      fill="#1c1c1c"
      fontSize="14"
      fontWeight="300"
      fontFamily="'Arial', sans-serif"
    >
      +
    </text>
  </svg>
);

// Helix — DNA double helix mark (brand pending logo from user)
export const HelixIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 80 32" className={className} fill="none" {...props}>
    <path
      d="M10 4c0 6 12 8 12 16s-12 8-12 8"
      stroke="#D32F2F"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M22 4c0 6-12 8-12 16s12 8 12 8"
      stroke="#D32F2F"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <text
      x="52"
      y="22"
      textAnchor="middle"
      fill="#D32F2F"
      fontSize="16"
      fontWeight="700"
      fontFamily="'Arial', sans-serif"
    >
      Helix
    </text>
  </svg>
);

// ─── Telephony Partners ──────────────────────────────────────────

export const TwilioIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#F22F46" />
    <circle cx="12" cy="12" r="6" stroke="#fff" strokeWidth="1.5" fill="none" />
    <circle cx="9.5" cy="9.5" r="1.25" fill="#fff" />
    <circle cx="14.5" cy="9.5" r="1.25" fill="#fff" />
    <circle cx="9.5" cy="14.5" r="1.25" fill="#fff" />
    <circle cx="14.5" cy="14.5" r="1.25" fill="#fff" />
  </svg>
);

export const AvayaIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#DA291C" />
    <path
      d="M8 16l4-10 4 10M9.5 13.5h5"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Ad Platforms ────────────────────────────────────────────────

export const GoogleAdsIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path d="M3 17.5L10.5 4l4 2.5L7 20z" fill="#FBBC04" />
    <path d="M10.5 4L18 17.5l-4 2.5L7 7z" fill="#4285F4" />
    <path d="M14.5 6.5L21 17.5l-4 2.5L10.5 9z" fill="#34A853" />
    <circle cx="5.5" cy="18.5" r="2.5" fill="#EA4335" />
  </svg>
);

export const MetaAdsIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M4 12c0-3 1.5-6 3.5-6 1.5 0 2.5 1.5 4.5 6 2 4.5 3 6 4.5 6 2 0 3.5-3 3.5-6s-1.5-6-3.5-6c-1.5 0-2.5 1.5-4.5 6-2 4.5-3 6-4.5 6C5.5 18 4 15 4 12z"
      stroke="#0668E1"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// ─── AI & Native Tool Partners ───────────────────────────────────

export const OpenAIIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M12 2l3 5.196h6L17 12l3 4.804h-6L12 22l-3-5.196H3L7 12 3 7.196h6L12 2z"
      fill="#000"
    />
    <path
      d="M12 5.5l1.8 3.118h3.6L15 12l2.4 3.382h-3.6L12 18.5l-1.8-3.118H6.6L9 12 6.6 8.618h3.6L12 5.5z"
      fill="#fff"
    />
  </svg>
);

export const DialogflowIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
      fill="#FF9800"
    />
    <path
      d="M12 2L3 7l9 5 9-5-9-5z"
      fill="#FFB74D"
    />
    <path
      d="M12 12l-9 5 9 5 9-5-9-5z"
      fill="#F57C00"
    />
  </svg>
);

export const DyteIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#2160FD" />
    <path
      d="M8 8l4 4-4 4M12 8l4 4-4 4"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GoogleTranslateIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect x="2" y="2" width="12" height="12" rx="2" fill="#4285F4" />
    <text
      x="8"
      y="11"
      textAnchor="middle"
      fill="#fff"
      fontSize="8"
      fontWeight="bold"
      fontFamily="sans-serif"
    >
      A
    </text>
    <rect x="10" y="10" width="12" height="12" rx="2" fill="#34A853" />
    <text
      x="16"
      y="19"
      textAnchor="middle"
      fill="#fff"
      fontSize="7"
      fontFamily="sans-serif"
    >
      文
    </text>
  </svg>
);

// ─── Payment & Automation ────────────────────────────────────────

export const StripeIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#635BFF" />
    <path
      d="M13.5 8.5c-1.5-.5-3-.5-3 1s1.5 1.5 3 2 3 1 3 3-1.5 2.5-3.5 2.5c-1 0-2.5-.3-3.5-1"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const ZapierIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="12" r="10" fill="#FF4F00" />
    <path
      d="M7 12h10M12 7v10M8.5 8.5l7 7M15.5 8.5l-7 7"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="3" fill="#FF4F00" stroke="#fff" strokeWidth="1" />
  </svg>
);

// ─── Status & Action Icons ───────────────────────────────────────

export const DoubleTickIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <path
      d="M2 13l4 4L14 9"
      stroke="#25D366"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 13l4 4L20 9"
      stroke="#25D366"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BookingConfirmIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <rect
      x="3"
      y="4"
      width="18"
      height="17"
      rx="2"
      stroke="#006828"
      strokeWidth="1.5"
    />
    <path d="M3 9h18" stroke="#006828" strokeWidth="1.5" />
    <path d="M8 2v4M16 2v4" stroke="#006828" strokeWidth="1.5" strokeLinecap="round" />
    <path
      d="M9 14l2 2 4-4"
      stroke="#006828"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ProgressThreadIcon: FC<IconProps> = ({
  className = "w-6 h-6",
  ...props
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
    <circle cx="12" cy="5" r="2.5" fill="#006828" />
    <circle cx="12" cy="12" r="2.5" fill="#006828" />
    <circle cx="12" cy="19" r="2.5" fill="#006828" />
    <path
      d="M12 7.5v2M12 14.5v2"
      stroke="#006828"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="2 2"
    />
  </svg>
);
