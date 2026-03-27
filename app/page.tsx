import CallToAction from "@/components/landing/calltoaction/calltoaction";
import Features from "@/components/landing/features/features";
import FooterSection from "@/components/landing/footer/footer-section";
import HeroHeader  from "@/components/landing/header/header";
import HeroSection from "@/components/landing/hero/hero-section";
import HowItWorks from "@/components/landing/howitworks/howitworks";
import IntegrationsSection from "@/components/landing/integration/integration-section";
import SolutionSection from "@/components/landing/solution/solution-section";
import PublicRouteGuard from "@/components/auth/public-route-guard";

export default function Home() {
  return (
    <>
      <PublicRouteGuard />
      <HeroHeader />
      <HeroSection />
      <IntegrationsSection />
      <SolutionSection />
      <Features />
      <HowItWorks />
      <CallToAction />
      <FooterSection />
    </>
  );
}
