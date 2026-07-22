import Nav from '@/components/Nav'
import ScrollObserver from '@/components/ScrollObserver'
import AnimationGate from '@/components/AnimationGate'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import Faq from '@/components/Faq'
import Cta from '@/components/Cta'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <>
      <ScrollObserver />
      <AnimationGate />
      <Nav />
      <Hero />
      <Problem />
      <Features />
      <Pricing />
      <Testimonials />
      <Faq />
      <Cta />
      <Footer />
    </>
  )
}
