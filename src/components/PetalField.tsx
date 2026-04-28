import type { CSSProperties } from 'react'

const COUNT = 28

function petalStyle(i: number): CSSProperties {
  const left = `${(i * 37) % 100}%`
  const delay = `${(i % 11) * 0.45}s`
  const duration = `${10 + (i % 7)}s`
  const size = 10 + (i % 5) * 4
  const hueRotate = (i * 17) % 40
  return {
    left,
    animationDelay: delay,
    animationDuration: duration,
    width: size,
    height: size * 1.35,
    filter: `hue-rotate(${hueRotate}deg)`,
    opacity: 0.35 + (i % 4) * 0.12,
  }
}

export function PetalField() {
  return (
    <div className="petal-field" aria-hidden>
      {Array.from({ length: COUNT }, (_, i) => (
        <span key={i} className="petal" style={petalStyle(i)} />
      ))}
    </div>
  )
}
