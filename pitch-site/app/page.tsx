import { Hero } from "@/components/Hero";
import { VitalsSection } from "@/components/VitalsSection";
import { ProofStats } from "@/components/ProofStats";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HonestyPanel } from "@/components/HonestyPanel";
import { TechStack } from "@/components/TechStack";
import { CTAFooter } from "@/components/CTAFooter";

export default function Home() {
  return (
    <main>
      <Hero />

      <VitalsSection id="proof" label="Vital sign 01" title="The proof, not the pitch.">
        <ProofStats />
      </VitalsSection>

      <VitalsSection label="Vital sign 02" title="Ten phases. One connected platform." dark>
        <FeatureGrid />
      </VitalsSection>

      <VitalsSection label="Vital sign 03" title="What's real, and what's honestly simulated.">
        <p className="text-muted -mt-6 mb-10 max-w-2xl">
          The development environment had no camera, no external network access, and no cloud
          credentials — so some pieces couldn&apos;t be run against live hardware or third-party
          services. Here&apos;s the exact line, stated plainly rather than blurred.
        </p>
        <HonestyPanel />
      </VitalsSection>

      <VitalsSection label="Vital sign 04" title="Built on a stack that scales." dark>
        <TechStack />
      </VitalsSection>

      <CTAFooter />
    </main>
  );
}
