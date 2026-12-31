export function StarMotif({ size = 18, className = '', strokeWidth = 1.6 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="8" width="16" height="16" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect
        x="8"
        y="8"
        width="16"
        height="16"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        transform="rotate(45 16 16)"
      />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
    </svg>
  )
}

export function Logo({ darkText = false }) {
  return (
    <span className={`brand-logo ${darkText ? 'brand-logo--dark' : ''}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <svg width="38" height="38" viewBox="0 0 44 44" fill="none">
          <path
            d="M22 2.5L26.8 11.6L36.4 7.6L32.4 17.2L41.5 22L32.4 26.8L36.4 36.4L26.8 32.4L22 41.5L17.2 32.4L7.6 36.4L11.6 26.8L2.5 22L11.6 17.2L7.6 7.6L17.2 11.6L22 2.5Z"
            fill="rgba(232,184,120,0.14)"
            stroke="#e8b878"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M15 30V21.5C15 17.6 18.1 14 22 12.5C25.9 14 29 17.6 29 21.5V30" stroke="#e8b878" strokeWidth="1.6" fill="#0c2422" />
          <rect x="13" y="30" width="18" height="2.5" rx="1.25" fill="#c9773b" />
          <circle cx="22" cy="22.5" r="2.2" fill="#c9773b" />
        </svg>
      </span>
      <span className="brand-logo__text">
        Safar<span>Uz</span>
      </span>
    </span>
  )
}

export function PatternBackdrop({ className = '' }) {
  return (
    <div className={`pattern-backdrop ${className}`} aria-hidden="true">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="girih-grid" width="96" height="96" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="0.9">
              <rect x="28" y="28" width="40" height="40" />
              <rect x="28" y="28" width="40" height="40" transform="rotate(45 48 48)" />
              <path d="M0 48H12M84 48H96M48 0V12M48 84V96" />
              <rect x="-10" y="-10" width="20" height="20" transform="rotate(45)" />
              <rect x="86" y="-10" width="20" height="20" transform="rotate(45 96 0)" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#girih-grid)" />
      </svg>
    </div>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>
      <StarMotif size={16} />
      <span>{children}</span>
    </div>
  )
}
