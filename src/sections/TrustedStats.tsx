import { Badge } from "../components/ui/Badge";
import { Container } from "../components/ui/Container";
import { Grid } from "../components/ui/Grid";
import { Section } from "../components/ui/Section";
import { StatsCard } from "../components/ui/StatsCard";
import "./sections.css";

const stats = [
  { value: "50K+", label: "Students" },
  { value: "4.9/5", label: "Rating" },
  { value: "120+", label: "Hours Content" },
  { value: "Lifetime", label: "Access" },
];

const trusted = ["React Guild", "CodeSprint", "Frontend Labs", "StackMentor"];

export function TrustedStats() {
  return (
    <Section variant="compact">
      <Container>
        <div className="trusted__logos" aria-label="Trusted by communities">
          {trusted.map((name) => (
            <Badge key={name} tone="neutral">
              {name}
            </Badge>
          ))}
        </div>
        <Grid columns="four">
          {stats.map((stat) => (
            <StatsCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
