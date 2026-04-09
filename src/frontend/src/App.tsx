import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Suspense, lazy } from "react";

const HeroSection = lazy(() => import("@/pages/HeroSection"));
const ServicesSection = lazy(() => import("@/pages/ServicesSection"));
const GallerySection = lazy(() => import("@/pages/GallerySection"));
const AboutSection = lazy(() => import("@/pages/AboutSection"));
const ContactSection = lazy(() => import("@/pages/ContactSection"));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section id="home">
          <Suspense fallback={<SectionLoader />}>
            <HeroSection />
          </Suspense>
        </section>

        <section id="services">
          <Suspense fallback={<SectionLoader />}>
            <ServicesSection />
          </Suspense>
        </section>

        <section id="gallery">
          <Suspense fallback={<SectionLoader />}>
            <GallerySection />
          </Suspense>
        </section>

        <section id="about">
          <Suspense fallback={<SectionLoader />}>
            <AboutSection />
          </Suspense>
        </section>

        <section id="contact">
          <Suspense fallback={<SectionLoader />}>
            <ContactSection />
          </Suspense>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
