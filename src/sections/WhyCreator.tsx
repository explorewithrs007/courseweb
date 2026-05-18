import { Container } from "../components/ui/Container";
import { FeatureList } from "../components/ui/FeatureList";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { IconBlock } from "../components/ui/IconBlock";
import { Section } from "../components/ui/Section";
import { StatsCard } from "../components/ui/StatsCard";
import "./sections.css";

const reasons = [
  {
    icon: "01",
    title: "Project-first teaching",
    text: "Every major concept lands inside a practical build, not a disconnected lecture.",
  },
  {
    icon: "02",
    title: "Creator guidance",
    text: "Lessons are sequenced by a developer who has taught thousands through real blockers.",
  },
  {
    icon: "03",
    title: "Career focus",
    text: "Portfolio, interview, and workflow guidance are built into the learning experience.",
  },
];

export function WhyCreator() {
  return (
    <Section variant="muted">
      <Container className="creator__grid">
        <div>
          <Heading
            eyebrow="Why this creator"
            title="Learn from a clear, practical teaching style"
            subtitle="The platform is built around deliberate practice, clean explanations, and projects that prove skill."
          />
          <FeatureList
            items={[
              "Short lessons with practical checkpoints",
              "Downloadable starter files and final code",
              "Updated modules as tools and patterns change",
            ]}
          />
        </div>
        <div className="creator__panel">
          <Grid columns="auto">
            {reasons.map((reason) => (
              <IconBlock key={reason.title} {...reason} />
            ))}
          </Grid>
          <div className="creator__metrics">
            <StatsCard value="8+" label="Project tracks" />
            <StatsCard value="24/7" label="Self-paced access" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
