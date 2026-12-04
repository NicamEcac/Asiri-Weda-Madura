import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Doctor } from "@/components/Doctor";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { IntroScreen } from "@/components/IntroScreen";
import { Navbar } from "@/components/Navbar";
import { Products } from "@/components/Products";
import { RevealObserver } from "@/components/RevealObserver";
import { Services } from "@/components/Services";
import { business, doctor, phones, services, siteUrl } from "@/lib/site";

/** LocalBusiness structured data — verified details only (no hours, coordinates or ratings). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${siteUrl}/#clinic`,
  name: business.nameSi,
  alternateName: business.nameEn,
  description: business.descriptionSi,
  url: siteUrl,
  logo: `${siteUrl}/assets/logo/asiri-logo-sage.png`,
  image: `${siteUrl}/og-image.jpg`,
  telephone: phones.map((p) => `+${p.whatsapp}`),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kanadarawa, Medawachchiya",
    addressCountry: "LK",
  },
  areaServed: "Medawachchiya, Sri Lanka",
  medicalSpecialty: "Ayurveda",
  availableService: services.map((s) => ({ "@type": "MedicalTherapy", name: s.en, description: s.si })),
  employee: {
    "@type": "Physician",
    name: doctor.nameSi,
    hasCredential: [doctor.qualificationSi, doctor.registrationSi],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#about"
        className="sr-only z-[200] rounded-full bg-sage px-5 py-3 font-semibold text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        ප්‍රධාන අන්තර්ගතයට යන්න
      </a>
      <IntroScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Doctor />
        <Products />
        <GallerySection />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
