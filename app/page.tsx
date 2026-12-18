import { HeroSection } from './_components/HeroSection'
import { ProductShowcase } from './_components/ProductShowcase'
import { FlavorSection } from './_components/FlavorSection'
import { BrandLabelSection } from './_components/BrandLabelSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <FlavorSection />
      <BrandLabelSection />
    </>
  )
}
