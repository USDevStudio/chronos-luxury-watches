import { StoreProvider } from '@/components/store-provider'
import { Loader } from '@/components/loader'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Collection } from '@/components/collection'
import { Craftsmanship } from '@/components/craftsmanship'
import { Materials } from '@/components/materials'
import { Heritage } from '@/components/heritage'
import { Gallery } from '@/components/gallery'
import { Reviews } from '@/components/reviews'
import { Boutiques } from '@/components/boutiques'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { CompareDrawer } from '@/components/compare-drawer'

export default function Page() {
  return (
    <StoreProvider>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Collection />
        <Craftsmanship />
        <Materials />
        <Heritage />
        <Gallery />
        <Reviews />
        <Boutiques />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CompareDrawer />
    </StoreProvider>
  )
}
