import { useState } from 'react'

type MascotProps = {
  className?: string
}

/**
 * Mascot slot. Uses /mascot/mascot.png when it exists and falls back to the
 * original SVG silhouette below. The square wrapper reserves space either way,
 * so the image can never shift the layout.
 */
export default function Mascot({ className = 'size-20' }: MascotProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block aspect-square shrink-0 ${className}`}
    >
      <MascotSilhouette className="absolute inset-0 size-full" />
      {!imageFailed && (
        <img
          src="/mascot/mascot.png"
          alt=""
          onError={() => setImageFailed(true)}
          className="absolute inset-0 size-full object-contain"
        />
      )}
    </span>
  )
}

function MascotSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      focusable="false"
    >
      <circle cx="60" cy="62" r="54" fill="var(--color-primary)" opacity="0.12" />
      <path d="M30 44 23 13l28 19Z" fill="var(--color-primary-hover)" />
      <path d="m90 44 7-31-28 19Z" fill="var(--color-primary-hover)" />
      <path
        d="M60 13c21 0 37 16 37 38v11c0 21-16 38-37 38S23 83 23 62V51c0-22 16-38 37-38Z"
        fill="var(--color-primary)"
      />
      <ellipse cx="60" cy="73" rx="22" ry="19" fill="var(--color-bg)" opacity="0.18" />
      <ellipse cx="47" cy="55" rx="4.4" ry="5.4" fill="var(--color-bg)" />
      <ellipse cx="73" cy="55" rx="4.4" ry="5.4" fill="var(--color-bg)" />
      <circle cx="48.6" cy="53.2" r="1.4" fill="var(--color-ink)" />
      <circle cx="74.6" cy="53.2" r="1.4" fill="var(--color-ink)" />
      <path
        d="M55 65c2.4 2.6 7.6 2.6 10 0"
        stroke="var(--color-bg)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="m60 75 5 6-5 7-5-7Z" fill="var(--color-gold)" />
    </svg>
  )
}
