import { useState, type ReactNode } from 'react'

const available = __AVAILABLE_IMAGES__
const stem = (p: string) => p.replace(/\.[a-z0-9]+$/i, '').toLowerCase()

/**
 * The file actually present in /public/images for a configured path.
 * Any format works: '/images/bride.jpg' also finds bride.png, bride.webp…
 */
export function resolveImage(src?: string) {
  if (!src) return undefined
  return available.includes(src) ? src : available.find((a) => stem(a) === stem(src))
}

interface Props {
  /** Path under /public, e.g. wedding.images.mandap */
  src?: string
  alt?: string
  className?: string
  eager?: boolean
  /** SVG/CSS fallback shown until (or instead of) the real image */
  children: ReactNode
}

/**
 * Real artwork when the file exists in /public/images, otherwise the
 * illustrated fallback. The fallback stays underneath until the image loads.
 */
export function Art({ src, alt = '', className = '', eager, children }: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const file = resolveImage(src)
  const useImage = !!file && !failed

  return (
    <div className={`art ${className}`} aria-hidden={alt ? undefined : true}>
      {(!useImage || !loaded) && children}
      {useImage && (
        <img
          className="art-img"
          src={file}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ opacity: loaded ? 1 : 0 }}
        />
      )}
    </div>
  )
}
