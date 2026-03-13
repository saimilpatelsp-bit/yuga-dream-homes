import { lazy, Suspense } from "react";
import YugaNavbar from "@/components/YugaNavbar";
import YugaHero from "@/components/YugaHero";
import WhatsAppFAB from "@/components/WhatsAppFAB";

// Lazy-load below-the-fold sections for faster initial paint
const YugaProperties = lazy(() => import("@/components/YugaProperties"));
const HarmonyIconSection = lazy(() => import("@/components/HarmonyIconSection"));
const YugaAbout = lazy(() => import("@/components/YugaAbout"));
const YugaTestimonials = lazy(() => import("@/components/YugaTestimonials"));
const YugaContact = lazy(() => import("@/components/YugaContact"));
const YugaFooter = lazy(() => import("@/components/YugaFooter"));

const SectionFallback = () => (
  <div className="flex items-center justify-center py-28">
    <div
      className="w-8 h-8 border-2 rounded-full animate-spin"
      style={{
        borderColor: "hsl(var(--border))",
        borderTopColor: "hsl(var(--orange))",
      }}
    />
  </div>
);

const Index = () => {
  return (
    <main className="min-h-screen">
      <YugaNavbar />
      <YugaHero />
      <Suspense fallback={<SectionFallback />}>
        <YugaProperties />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <HarmonyIconSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <YugaAbout />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <YugaTestimonials />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <YugaContact />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <YugaFooter />
      </Suspense>
      <WhatsAppFAB />
    </main>
  );
};

export default Index;
