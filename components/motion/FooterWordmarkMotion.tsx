import { site } from "@/content/site";
import { BanknoteWordmark } from "@/components/ui/banknote-wordmark";

export function FooterWordmarkMotion() {
  return (
    <>
      <div
        className="mx-[2.5vw] mt-3 grid min-h-[calc(11vw_+_clamp(22px,3.2vw,44px))] items-end md:mt-4"
        aria-hidden="true"
      >
        <BanknoteWordmark text={site.name} />
      </div>
      <div id="footer-signature" aria-hidden="true" />
    </>
  );
}
