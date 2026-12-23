import { HeroSection } from './_components/HeroSection'
import { FlavorMarquee } from './_components/FlavorMarquee'
import { IceCreamMenu } from './_components/menu/IceCreamMenu'
import { ContactCta } from './_components/ContactCta'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FlavorMarquee />
      <IceCreamMenu />
      <ContactCta />
    </>
  )
}
