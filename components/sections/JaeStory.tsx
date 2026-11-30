import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { StoryPortrait } from "./StoryPortrait";

export function JaeStory() {
  const { story } = about;

  return (
    <section
      aria-labelledby="jae-story-heading"
      className="section-space border-t border-line"
    >
      <Container className="grid items-center gap-x-8 gap-y-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-6 md:col-start-7 md:row-start-1">
          <h2 id="jae-story-heading" className="heading">
            {story.heading}
          </h2>
          <p className="body-large mt-6 max-w-prose text-muted">{story.text}</p>
        </div>

        <figure className="min-w-0 md:col-span-5 md:col-start-1 md:row-start-1">
          <StoryPortrait>
            <Image
              src={`/images/${story.image}.webp`}
              alt="Two people talk by a tall window with a laptop open in front of them."
              fill
              sizes="(min-width: 1376px) 520px, (min-width: 768px) 41vw, 92vw"
              className="object-cover object-[55%_50%]"
            />
          </StoryPortrait>
          <figcaption className="mt-3 text-sm text-muted">
            {home.meet.imagePlaceholder}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
