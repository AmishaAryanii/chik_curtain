import Header from './components/Header'
import { Hero, About, Products, Benefits, Gallery, Steps, Testimonials, CTA, Footer, FloatingContact } from './components/Sections'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><About /><Products /><Benefits /><Gallery /><Steps /><Testimonials /><CTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
