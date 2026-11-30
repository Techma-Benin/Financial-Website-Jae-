import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { SayHelloBand } from "@/components/sections/SayHelloBand";
import { ServiceFees } from "@/components/sections/ServiceFees";
import { ServiceList } from "@/components/sections/ServiceList";
import { faq } from "@/content/faq";
import { servicesHero } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...servicesHero, path: "/services" });

const serviceQuestions = faq.filter(({ id }) =>
  ["1", "2", "4", "7"].includes(id),
);

export default function ServicesPage() {
  return (
    <>
      <PageHero {...servicesHero} image="planning" />
      <ServiceList />
      <div className="pt-20 md:pt-28">
        <ServiceFees />
      </div>
      <Faq items={serviceQuestions} />
      <SayHelloBand />
    </>
  );
}
