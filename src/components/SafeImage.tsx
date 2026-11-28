import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { resolveAsset } from '../utils/assets'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  fit?: 'cover' | 'contain'
  position?: string
  label?: string
}

/**
 * Shows an image, or an elegant placeholder if the file is missing.
 * Transparent PNGs keep their transparency (no background is added).
 * Used from Step 2 onward for couple photos, gallery and decorations.
 */
export default function SafeImage({ src, alt, className = '', fit = 'cover', position = 'center', label }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-cream to-blush/60 text-gold-dark ${className}`}
      >
        <ImageOff size={28} strokeWidth={1.4} />
        <span className="px-3 text-center text-xs">{label ?? 'Add your photo here'}</span>
      </div>
    )
  }

  return (
    <img
      src={resolveAsset(src)}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
      style={{ objectFit: fit, objectPosition: position }}
    />
  )
}
