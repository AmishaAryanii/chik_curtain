// ============ EDIT EVERYTHING BUSINESS-RELATED HERE ============
export const site = {
  brand: '/images/logo.png',
  tagline: 'Chik curtains & safety nets',
  description: 'Stylish, durable and functional Chik curtains, bamboo blinds and pigeon safety nets for homes, balconies and commercial spaces.',
  phone: '+919821628243',          // used in tel: link
  phoneDisplay: '+919821628243',
  whatsapp: '919821628243',        // digits only, used in wa.me link
  whatsappDisplay: '+919821628243',
  address: 'Galaxy Diamond Plaza, C 1A, Haibatpur, Sector 4, Greater Noida',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM · Sun: By appointment',
  socials: { facebook: '#', instagram: '#', youtube: '#' },
  defaultMessage: 'Hello! I would like to enquire about your products.',
}

// Put your photos in /public/images using these file names (or change the paths).
// If a file is missing, a bamboo-pattern placeholder appears instead of a broken image.
export const images = {
  hero: '/images/banner.png',
  about: '/images/about.png',
  cta: '/images/cta.png',
}

export const nav = ['Home', 'About', 'Products', 'Benefits', 'Gallery',]

export const products = [
  { title: 'Traditional Chik Curtains', img: '/images/img1.jpeg', alt: 'Natural bamboo Chik curtain on a window',
    desc: 'Natural bamboo look with a classic, timeless finish for every window.' },
  { title: 'Roll-Up Bamboo Blinds', img: '/images/img4.jpeg', alt: 'Roll-up bamboo blind partially raised',
    desc: 'Easy roll-up operation with a natural aesthetic, ideal for windows and balconies.' },
  { title: 'Pigeon Safety Nets', img: '/images/img3.jpeg', alt: 'Pigeon safety net installed on an apartment balcony',
    desc: 'Practical balcony protection that keeps pigeons out of apartments and homes.' },
  { title: 'Balcony Chik Blinds', img: '/images/img2.jpeg', alt: 'Chik blinds on a terrace balcony',
    desc: 'Privacy and shade with an elegant outdoor look for balconies and terraces.' },
]

export const benefits = [
  { icon: 'Gem', title: 'Premium Quality Materials', text: 'Durable bamboo and weather-ready fittings.' },
  { icon: 'Sparkles', title: 'Elegant & Modern Designs', text: 'Looks that complement today’s interiors.' },
  { icon: 'Ruler', title: 'Customised Solutions', text: 'Made to fit your exact window or balcony.' },
  { icon: 'Wrench', title: 'Professional Installation', text: 'Neat, safe fitting by trained installers.' },
  { icon: 'BadgeIndianRupee', title: 'Affordable Pricing', text: 'Honest quotes with no hidden charges.' },
  { icon: 'Smile', title: 'Customer Satisfaction', text: 'We follow up until you are happy.' },
]

// span = Tailwind grid span classes for the asymmetric layout
export const gallery = [
  { img: '/images/1.jpeg', alt: 'Chik curtains in a living room', span: 'col-span-2 row-span-2' },
  { img: '/images/imgg2.jpeg', alt: 'Bamboo blinds on a window', span: '' },
  { img: '/images/imgg3.jpeg', alt: 'Balcony Chik blind installation', span: 'row-span-2' },
  { img: '/images/imgg4.jpeg', alt: 'Pigeon safety net installation', span: '' },
  // { img: '/images/imgg5.jpeg', alt: 'Modern home interior with natural window covering', span: 'col-span-2' },
]

export const steps = [
  { title: 'Contact Us', text: 'Call or message us on WhatsApp.' },
  { title: 'Share Your Requirements', text: 'Tell us sizes, place and style, or send photos.' },
  { title: 'Get the Best Quote', text: 'Receive a clear, fair price quickly.' },
  { title: 'Professional Installation', text: 'Our team fits everything neatly.' },
]

export const testimonials = [
  { name: 'Sunil Prasad', place: 'Noida', text: 'Absolutely loved the quality of the Chik curtains! They look elegant, provide great shade and have completely enhanced the look of our home. Highly recommended!.' },
  { name: 'Amisha ', place: 'Surajpur', text: 'Got pigeon safety nets installed on our balcony. The work was neat, professional and the finishing was excellent. Very happy with the overall experience!' },
  { name: 'Govind Mishra', place: 'Gaur City', text: 'The bamboo blinds are exactly what we wanted for our balcony. Beautiful design, good quality and a perfect fit. Great service and value for money!"' },
]
