import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { FeatureList } from "../components/ui/FeatureList";
import { Heading } from "../components/ui/Heading";
import { Section } from "../components/ui/Section";
import "./sections.css";

export function FreeDemo() {
  return (
    <Section id="demo">
      <Container className="demo__grid">
        <div>
          <Heading
            eyebrow="Free demo"
            title="Watch the teaching style before you enroll"
            subtitle="Preview the course structure, project walkthroughs, and how concepts are explained inside real builds."
          />
          <FeatureList items={["20-minute React lesson", "Project setup preview", "Roadmap walkthrough"]} />
        </div>
        <div className="demo__panel">
          <div className="demo__video" aria-label="Free demo video preview">
            <span>Play</span>
          </div>
          <Button href="#pricing">Get the Demo Access</Button>
        </div>
      </Container>
    </Section>
  );
}
