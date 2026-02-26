import YugaNavbar from "@/components/YugaNavbar";
import YugaHero from "@/components/YugaHero";
import YugaProperties from "@/components/YugaProperties";
import YugaAbout from "@/components/YugaAbout";
import YugaTestimonials from "@/components/YugaTestimonials";
import YugaContact from "@/components/YugaContact";
import YugaFooter from "@/components/YugaFooter";
import WhatsAppFAB from "@/components/WhatsAppFAB";

const Index = () => {
  return (
    <main className="min-h-screen">
      <YugaNavbar />
      <YugaHero />
      <YugaProperties />
      <YugaAbout />
      <YugaTestimonials />
      <YugaContact />
      <YugaFooter />
      <WhatsAppFAB />
    </main>
  );
};

export default Index;
