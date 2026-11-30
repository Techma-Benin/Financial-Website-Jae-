import { Container } from "@/components/layout/Container";
import { about } from "@/content/about";
import { TeamDiagram } from "./TeamDiagram";

export function TeamOrbit() {
  const { team } = about;

  return (
    <section className="section-space bg-night text-white" aria-labelledby="team-heading">
      <Container className="grid items-center gap-x-8 gap-y-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-4">
          <h2 id="team-heading" className="heading">
            {team.heading}
          </h2>
          <p id="team-description" className="body-large mt-6 text-white/70">
            {team.text}
          </p>
        </div>

        <div className="min-w-0 md:col-span-8">
          <TeamDiagram
            client={team.client}
            lead={team.lead}
            specialists={team.specialists}
          />
        </div>
      </Container>
    </section>
  );
}
