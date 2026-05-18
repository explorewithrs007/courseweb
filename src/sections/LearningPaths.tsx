import { Container } from "../components/ui/Container";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { PathCard } from "../components/ui/PathCard";
import { Section } from "../components/ui/Section";

const paths = [
  {
    title: "Beginner Developer Path",
    label: "0 to foundation",
    items: ["HTML, CSS, JavaScript", "Git and GitHub workflow", "Responsive project builds"],
    tone: "accent" as const,
  },
  {
    title: "Frontend Developer Path",
    label: "UI to product",
    items: ["React architecture", "API integration", "Dashboard and commerce apps"],
    tone: "cool" as const,
  },
  {
    title: "Interview Preparation Path",
    label: "Job ready",
    items: ["DSA problem patterns", "System thinking basics", "Portfolio and resume polish"],
    tone: "warm" as const,
  },
];

export function LearningPaths() {
  return (
    <Section id="paths">
      <Container>
        <Heading
          eyebrow="Learning paths"
          title="Choose the route that matches your next milestone"
          subtitle="Each path combines lessons, guided practice, and projects so learning turns into visible proof."
        />
        <Grid columns="three">
          {paths.map((path) => (
            <PathCard key={path.title} {...path} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
