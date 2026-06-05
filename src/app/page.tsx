import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSolutionSection from "@/components/sections/ProblemSolutionSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AudiencesSection from "@/components/sections/AudiencesSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CTASection from "@/components/sections/CTASection";
import QuoteForm from "@/components/sections/QuoteForm";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <AboutSection />
        <ServicesSection />
        <AudiencesSection />
        <BenefitsSection />
        <HowItWorksSection />
        <CTASection />
        <QuoteForm />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton variant="floating" label="Pedir orçamento" />
    </>
  );
}
