import { site } from "@/content/site";
import { ParticleWordmark } from "@/components/ui/particle-wordmark";

export function FooterWordmarkMotion() {
  return (
    <>
      <div className="mx-[2.5vw] mt-6 md:mt-8" aria-hidden="true">
        <ParticleWordmark text={site.name} />
      </div>
      <div id="footer-signature" aria-hidden="true" />
    </>
  );
}
