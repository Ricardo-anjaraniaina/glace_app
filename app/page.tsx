import { HeroSection } from './_components/HeroSection'
import { FlavorMarquee } from './_components/FlavorMarquee'
import { FeaturedProducts } from './_components/FeaturedProducts'
import { ProductCategoryTabs } from './_components/ProductCategoryTabs'
import { FlavorSection } from './_components/FlavorSection'
import { BrandStory } from './_components/BrandStory'
import { ContactCta } from './_components/ContactCta'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FlavorMarquee />
      <FeaturedProducts />
      <ProductCategoryTabs />
      <FlavorSection />
      <BrandStory />
      <ContactCta />
    </>
  )
}
