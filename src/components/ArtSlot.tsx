import { useState } from 'react'

type ArtSlotProps = {
  /** CSS aspect-ratio, e.g. "3/4", "16/6". Reserves the box before art loads. */
  ratio?: string
  /** Placeholder caption, e.g. "ภาพปก 3:4". */
  label: string
  /** Fill later with real art; the slot keeps its size either way. */
  src?: string
  alt?: string
  /** `contain` keeps transparent art (e.g. the mascot) inside the slot. */
  fit?: 'cover' | 'contain'
  /** Let the parent control the height instead of reserving `ratio`. */
  stretch?: boolean
  className?: string
}

/**
 * Neutral image placeholder from DESIGN.md Part B. Flat surface only —
 * no gradient, no giant letter, no glow. Swap real art in via `src`.
 */
export default function ArtSlot({
  ratio = '3/4',
  label,
  src,
  alt = '',
  fit = 'cover',
  stretch = false,
  className = '',
}: ArtSlotProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div
      className={`relative overflow-hidden rounded-control border border-line bg-surface-2 ${className}`}
      style={stretch ? undefined : { aspectRatio: ratio }}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center px-2 text-center text-[13px] leading-snug text-mute">
          {label}
        </span>
      )}
    </div>
  )
}
