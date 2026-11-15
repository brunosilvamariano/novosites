import { Icon } from '@/components/Icon'
import { SiteScripts } from '@/components/SiteScripts'
import { Contact } from '@/sections/rosa-sul/Contact'
import { Faq } from '@/sections/rosa-sul/Faq'
import { GoogleReviews } from '@/sections/rosa-sul/GoogleReviews'
import { Hero } from '@/sections/rosa-sul/Hero'
import { HowItWorks } from '@/sections/rosa-sul/HowItWorks'
import { Pieces } from '@/sections/rosa-sul/Pieces'
import { Results } from '@/sections/rosa-sul/Results'
import { Services } from '@/sections/rosa-sul/Services'
import { SiteFooter } from '@/sections/rosa-sul/SiteFooter'
import { SiteHeader } from '@/sections/rosa-sul/SiteHeader'
import { Testimonials } from '@/sections/rosa-sul/Testimonials'

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services />
        <Faq />
        <Results />
        <GoogleReviews />
        <Pieces />
        <Testimonials />
        <HowItWorks />
        <Contact />
      </main>
      <SiteFooter />
      <a
        className="floating-quote"
        href="#contact"
        aria-label="Ir ao orçamento demonstrativo"
      >
        <Icon name="whatsapp" />
      </a>
      <SiteScripts />
    </>
  )
}
