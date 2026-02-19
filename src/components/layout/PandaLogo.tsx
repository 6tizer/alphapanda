export function PandaLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Panda head */}
      <circle cx="16" cy="18" r="11" fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="1.5"/>
      {/* Ears */}
      <circle cx="8" cy="9" r="4" fill="currentColor"/>
      <circle cx="24" cy="9" r="4" fill="currentColor"/>
      {/* Eye patches */}
      <ellipse cx="12" cy="17" rx="3.5" ry="3" fill="currentColor"/>
      <ellipse cx="20" cy="17" rx="3.5" ry="3" fill="currentColor"/>
      {/* Eyes */}
      <circle cx="12" cy="17" r="1.5" fill="var(--bg-primary)"/>
      <circle cx="20" cy="17" r="1.5" fill="var(--bg-primary)"/>
      {/* Nose */}
      <ellipse cx="16" cy="21" rx="2" ry="1.2" fill="currentColor" opacity="0.6"/>
      {/* Antenna signal */}
      <line x1="16" y1="7" x2="16" y2="2" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="16" cy="2" r="1.5" fill="var(--accent-primary)"/>
      <path d="M12 4.5 Q14 3 16 3.5" stroke="var(--accent-primary)" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M20 4.5 Q18 3 16 3.5" stroke="var(--accent-primary)" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.6"/>
    </svg>
  )
}
