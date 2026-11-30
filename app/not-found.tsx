import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { missing } from "@/content/not-found";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <PageHero {...missing}>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">{missing.home}</ButtonLink>
        <ButtonLink href={site.hello.href} variant="secondary">
          {missing.hello}
        </ButtonLink>
      </div>
    </PageHero>
  );
}
