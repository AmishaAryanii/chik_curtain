import { CheckCircle2, Quote, Phone, Leaf, MapPin, Clock, Star, Gem, Sparkles, Ruler, Wrench, BadgeIndianRupee, Smile } from 'lucide-react'
const iconMap = { Gem, Sparkles, Ruler, Wrench, BadgeIndianRupee, Smile }
import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa'
import { site, images, products, benefits, gallery, steps, testimonials, nav } from '../config/site'
import { Img, Reveal, Heading, Button, waLink } from './ui'

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center">
      <Img src={images.hero} alt="Bamboo Chik curtains on large balcony windows" eager className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-24 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl">Bring Natural Elegance to Your Windows</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Premium Chik Curtains & Pigeon Safety Nets for Beautiful, Comfortable and Protected Spaces.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#products" variant="gold">Explore Our Products</Button>
            <Button href={waLink()} variant="outline"><FaWhatsapp size={18} />WhatsApp Us</Button>
          </div>
          <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-white/80">Elegant Designs | Quality Materials | Professional Installation</p>
        </div>
      </div>
    </section>
  )
}

export function About() {
  const points = ['Homes, balconies and commercial spaces', 'Made-to-measure sizes and finishes', 'Neat installation by our own team']
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative">
            <Img src={images.about} alt="Bamboo Chik curtains in a beautifully furnished home" className="aspect-[4/5] w-full rounded-xl shadow-xl" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="text-3xl font-semibold leading-tight text-forest md:text-4xl">Natural Beauty Meets Everyday Comfort</h2>
          <p className="mt-5 leading-relaxed text-charcoal/75">{site.description} Every order is measured, made and fitted with care so it looks right and lasts.</p>
          <ul className="mt-7 space-y-3">
            {points.map(p => <li key={p} className="flex items-center gap-3"><CheckCircle2 className="shrink-0 text-gold" size={20} />{p}</li>)}
          </ul>
          <Button href={waLink('Hello! I would like a free consultation.')} variant="green" className="mt-9"><FaWhatsapp size={18} />Get a Free Consultation</Button>
        </Reveal>
      </div>
    </section>
  )
}

export function Products() {
  return (
    <section id="products" className="bg-beige/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading title="Explore Our Premium Solutions" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-forest/10 bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="overflow-hidden"><Img src={p.img} alt={p.alt} className="aspect-[3/3] w-full transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-forest">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">{p.desc}</p>
                  <Button href={waLink(`Hello! I would like to enquire about ${p.title}.`)} variant="whatsapp" className="mt-5 w-full"><FaWhatsapp size={18} />Enquire on WhatsApp</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Benefits() {
  return (
    <section id="benefits" className="bg-sage py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading title="Why Choose Us" text="Quality you can see, service you can rely on." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = iconMap[b.icon] || Star
            return (
              <Reveal key={b.title} delay={(i % 3) * 80}>
                <div className="group h-full rounded-xl border border-forest/10 bg-ivory p-7 transition-all duration-300 hover:border-gold hover:shadow-lg">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-forest text-gold transition-transform duration-300 group-hover:scale-110"><Icon size={22} /></span>
                  <h3 className="mt-5 text-lg font-semibold text-forest">{b.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{b.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading title="Transforming Spaces Beautifully" />
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[250px] md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <Reveal key={g.alt} delay={i * 60} className={g.span}>
              <figure className="group h-full overflow-hidden rounded-xl">
                <Img src={g.img} alt={g.alt} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="bg-forest py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading title="How It Works" text="From first message to finished installation in four simple steps." light />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gold/40 md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:h-px md:w-auto" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-charcoal">{i + 1}</span>
              <div><h3 className="text-lg font-semibold text-white">{s.title}</h3><p className="mt-1.5 text-sm text-white/75">{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading title="What Our Customers Say" text="Sample content – replace with real customer reviews in src/config/site.js." />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 80}>
              <blockquote className="h-full rounded-xl border border-forest/10 bg-ivory p-7 shadow-sm">
                <Quote className="text-gold" size={28} />
                <p className="mt-4 leading-relaxed text-charcoal/80">{t.text}</p>
                <footer className="mt-6 border-t border-forest/10 pt-4 text-sm"><strong className="text-forest">{t.name}</strong><span className="text-charcoal/60"> · {t.place}</span></footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      <Img src={images.cta} alt="Balcony with bamboo Chik blinds" className="absolute inset-0 -z-10 h-full w-full" />
      {/* <div className="absolute inset-0 -z-10 bg-forest/80" /> */}
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-3xl font-semibold text-forest md:text-5xl">Give Your Home a Beautiful Natural Touch</h2>
        <p className="mt-5 text-lg text-charcoal/80">Looking for stylish Chik Curtains or reliable Pigeon Safety Nets? Let's make your space more comfortable and beautiful.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={`tel:${site.phone}`} variant="gold"><Phone size={18} />Call Now</Button>
          <Button href={waLink()} variant="whatsapp"><FaWhatsapp size={18} />Chat on WhatsApp</Button>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const social = [[FaFacebookF, 'facebook', 'Facebook'], [FaInstagram, 'instagram', 'Instagram'], [FaYoutube, 'youtube', 'YouTube']]
  const row = 'flex items-start gap-3'
  return (
    <footer id="contact" className="scroll-mt-20 bg-charcoal pb-28 pt-16 text-white/75 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-lg bg-gold text-forest"><Leaf size={20} /></span><span className="font-display text-xl text-white">{site.brand}</span></div>
          <p className="mt-4 text-sm leading-relaxed">{site.description}</p>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">{nav.map(n => <li key={n}><a href={`#${n.toLowerCase()}`} className="transition-colors hover:text-gold">{n}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className={row}><Phone size={18} className="mt-0.5 shrink-0 text-gold" /><a href={`tel:${site.phone}`} className="hover:text-gold">{site.phoneDisplay}</a></li>
            <li className={row}><FaWhatsapp size={18} className="mt-0.5 shrink-0 text-gold" /><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{site.whatsappDisplay}</a></li>
            <li className={row}><MapPin size={18} className="mt-0.5 shrink-0 text-gold" />{site.address}</li>
            <li className={row}><Clock size={18} className="mt-0.5 shrink-0 text-gold" />{site.hours}</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Follow Us</h3>
          <div className="flex gap-3">
            {social.map(([Icon, key, label]) => (
              <a key={key} href={site.socials[key]} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 transition-all hover:-translate-y-0.5 hover:border-gold hover:text-gold"><Icon size={18} /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs lg:px-8">© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
    </footer>
  )
}

export function FloatingContact() {
  const pill = 'group flex h-14 items-center gap-2 overflow-hidden rounded-full px-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'
  const label = 'max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[100px]'
  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
        <a href={`tel:${site.phone}`} aria-label="Call now" className={`${pill} bg-forest`}><Phone size={22} /><span className={label}>Call Now</span></a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${pill} bg-[#25D366]`}><FaWhatsapp size={26} /><span className={label}>WhatsApp</span></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-forest/10 bg-ivory/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,.08)] backdrop-blur md:hidden">
        <Button href={`tel:${site.phone}`} variant="green" className="!py-3.5"><Phone size={18} />Call Now</Button>
        <Button href={waLink()} variant="whatsapp" className="!py-3.5"><FaWhatsapp size={18} />WhatsApp</Button>
      </div>
    </>
  )
}
