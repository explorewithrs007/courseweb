import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { Heading } from "../components/ui/Heading";
import { HeroVisual } from "../components/ui/HeroVisual";
import { Section } from "../components/ui/Section";
import "./sections.css";

export function Hero() {
  return (
    <Section id="top" variant="hero">
      <Container className="hero__grid">
        <div className="hero__copy">
          <Badge tone="accent">Creator-led development courses</Badge>
          <Heading
            level={1}
            title="Become a Job-Ready Developer with Practical Coding Courses"
            subtitle="Master Web Development, React, DSA, and Full Stack Development through structured, project-based learning."
          />
          <div className="hero__actions">
            <Button href="#courses">Explore Courses</Button>
            <Button href="#demo" variant="secondary">
              Watch Free Demo
            </Button>
          </div>
        </div>
        <HeroVisual />
      </Container>
    </Section>
  );
}
