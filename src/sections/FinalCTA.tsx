import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import "./sections.css";

export function FinalCTA() {
  return (
    <Section variant="compact">
      <Container>
        <div className="cta-panel">
          <h2>Start building the skills your next developer role expects.</h2>
          <p>
            Join a practical, project-based learning system built for developers who want clear
            structure and real output.
          </p>
          <Button href="#pricing">Explore Course Bundles</Button>
        </div>
      </Container>
    </Section>
  );
}
