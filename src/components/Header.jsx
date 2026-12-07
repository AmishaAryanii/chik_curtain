import { useEffect, useState } from 'react'
import { Menu, X, Leaf } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { site, nav } from '../config/site'
import { Button, waLink } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'bg-ivory/95 backdrop-blur shadow-sm' : 'bg-transparent'}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-forest text-gold"><Leaf size={20} /></span>
          <span className="leading-tight">
            <span className={`block font-display text-xl font-semibold ${solid ? 'text-forest' : 'text-white'}`}>{site.brand}</span>
            <span className={`hidden text-[11px] sm:block ${solid ? 'text-charcoal/60' : 'text-white/75'}`}>{site.tagline}</span>
          </span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map(n => (
            <li key={n}><a href={`#${n.toLowerCase()}`} className={`text-sm font-medium transition-colors hover:text-gold ${solid ? 'text-charcoal' : 'text-white'}`}>{n}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button href={waLink()} variant="whatsapp" className="hidden !px-5 !py-2.5 sm:inline-flex"><FaWhatsapp size={18} />WhatsApp Us</Button>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}
            className={`grid h-11 w-11 place-items-center rounded-lg lg:hidden ${solid ? 'text-forest' : 'text-white'}`}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <div className={`grid overflow-hidden bg-ivory transition-all duration-300 lg:hidden ${open ? 'grid-rows-[1fr] border-t border-forest/10' : 'grid-rows-[0fr]'}`}>
        <ul className="min-h-0 px-5" aria-hidden={!open}>
          <li className="list-none py-2">
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="block border-b border-forest/10 py-3.5 font-medium text-charcoal">{n}</a>
            ))}
            <div className="pt-4 pb-2"><Button href={waLink()} variant="whatsapp" tabIndex={open ? 0 : -1} className="w-full"><FaWhatsapp size={18} />WhatsApp Us</Button></div>
          </li>
        </ul>
      </div>
    </header>
  )
}
