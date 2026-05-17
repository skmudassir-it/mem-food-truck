import { HeroSection } from "./components/HeroSection"
import { GalleryStrip } from "./components/GalleryStrip"
import { ComboSection } from "./components/ComboSection"
import { MenuSection } from "./components/MenuSection"
import { EventsSection } from "./components/EventsSection"
import { TestimonialsSection } from "./components/TestimonialsSection"
import { AboutSection } from "./components/AboutSection"
import { ContactSection } from "./components/ContactSection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <GalleryStrip />
      <ComboSection />
      <MenuSection />
      <EventsSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
