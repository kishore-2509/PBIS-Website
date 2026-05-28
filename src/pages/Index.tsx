import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { PartnerLogos } from "@/components/landing/PartnerLogos";
import { WhyPbis } from "@/components/landing/WhyPbis";
import { Services } from "@/components/landing/Services";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { About } from "@/components/landing/About";
import { News } from "@/components/landing/News";
import { Careers } from "@/components/landing/Careers";
import { WhyPBI } from "@/components/landing/WhyPBI";
import { AIChatbotCTA } from "@/components/landing/AIChatbotCTA";
import { FooterCTA } from "@/components/landing/FooterCTA";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";
// import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { CookieConsent } from "@/components/landing/CookieConsent";

const Index = () => (
  <main className="min-h-screen bg-background">
    <CookieConsent />
    <Navbar />
    <Hero />
    
    
    <WhyPbis />
    <Services />
    <HowItWorks />
    <About />
    <News />
    <PartnerLogos />
    <Careers />
    <WhyPBI />
    <Stats />
    <AIChatbotCTA />
    <Testimonials />
    <CTA />
    <FooterCTA />
    {/* <Contact /> */}
    <Footer />
  </main>
);

export default Index;
