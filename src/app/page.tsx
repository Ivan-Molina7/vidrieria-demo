import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ContactFormSection } from "@/components/ContactFormSection";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery/Gallery";
import { Header } from "@/components/Header/Header";
import { TopBar } from "@/components/Header/TopBar";
import { Hero } from "@/components/Hero";
import { MapSection } from "@/components/Map";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Services } from "@/components/Services/Services";
import { StickyContactBar } from "@/components/StickyContactBar";
import { site } from "@/data/site";

/** JSON-LD solo con datos confirmados (sin horario, email ni redes). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  telephone: site.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: site.city,
    addressCountry: "UY",
  },
};

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-[var(--radius)] bg-white px-4 py-2 font-semibold text-petrol focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <TopBar />
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Faq />
        <Contact />
        <ContactFormSection />
        <MapSection />
      </main>
      <Footer />
      <MotionProvider />
      <StickyContactBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
