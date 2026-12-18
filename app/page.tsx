import { HeroSection } from './_components/HeroSection'
import { FeaturedProducts } from './_components/FeaturedProducts'
import { ProductCategoryTabs } from './_components/ProductCategoryTabs'
import { FlavorSection } from './_components/FlavorSection'
import { BrandStory } from './_components/BrandStory'
import { ContactCta } from './_components/ContactCta'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <ProductCategoryTabs />
      <FlavorSection />
      <BrandStory />
      <ContactCta />
    </>
  )
}
