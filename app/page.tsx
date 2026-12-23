import { HeroSection } from './_components/HeroSection'
import { FlavorMarquee } from './_components/FlavorMarquee'
import { ProductCategoryTabs } from './_components/ProductCategoryTabs'
import { IceCreamMenu } from './_components/menu/IceCreamMenu'
import { FlavorSection } from './_components/FlavorSection'
import { ContactCta } from './_components/ContactCta'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FlavorMarquee />
      <ProductCategoryTabs />
      <IceCreamMenu />
      <FlavorSection />
      <ContactCta />
    </>
  )
}
