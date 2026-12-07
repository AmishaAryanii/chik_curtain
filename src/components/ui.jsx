import { useEffect, useRef, useState } from 'react'
import { site } from '../config/site'

export const waLink = (msg = site.defaultMessage) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`

export function Img({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`slat-bg ${className}`} />
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>
}

export function Heading({ title, text, light = false, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-12`}>
      <h2 className={`text-3xl md:text-4xl font-semibold leading-tight ${light ? 'text-white' : 'text-forest'}`}>{title}</h2>
      {text && <p className={`mt-4 leading-relaxed ${light ? 'text-white/80' : 'text-charcoal/70'}`}>{text}</p>}
    </div>
  )
}

const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0'
const styles = {
  gold: 'bg-gold text-charcoal hover:bg-[#d4b57f] hover:shadow-lg',
  green: 'bg-forest text-white hover:bg-[#1c3d30] hover:shadow-lg',
  outline: 'border border-white/70 text-white hover:bg-white hover:text-forest',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1fb857] hover:shadow-lg',
}
export function Button({ variant = 'gold', href, className = '', children, ...rest }) {
  const ext = href?.startsWith('http')
  return <a href={href} className={`${base} ${styles[variant]} ${className}`} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{children}</a>
}
