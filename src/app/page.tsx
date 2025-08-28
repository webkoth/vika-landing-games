import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/hero";
import { ProblemAgitationSection } from "@/components/sections/problem-agitation";
import { SolutionSection } from "@/components/sections/solution";
import { GamesCatalogSection } from "@/components/sections/games-catalog";
import { AuthoritySection } from "@/components/sections/authority";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQSection } from "@/components/sections/faq";
import { CTASection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ProblemAgitationSection />
        <SolutionSection />
        <GamesCatalogSection />
        <AuthoritySection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
