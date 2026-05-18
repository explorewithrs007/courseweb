import { Container } from "../components/ui/Container";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { ProjectCard } from "../components/ui/ProjectCard";
import { Section } from "../components/ui/Section";

const projects = [
  { title: "Portfolio Website", skill: "Responsive layouts and personal branding" },
  { title: "E-commerce App", skill: "Product flows, cart state, and checkout UI" },
  { title: "React Dashboard", skill: "Charts, filters, tables, and component structure" },
  { title: "Authentication System", skill: "Protected routes, forms, and secure UX" },
  { title: "Blog CMS", skill: "Content models, CRUD flows, and editor screens" },
  { title: "DSA Problem Tracker", skill: "Progress states, sorting, and practice planning" },
];

export function Projects() {
  return (
    <Section>
      <Container>
        <Heading
          eyebrow="Projects students build"
          title="Graduate with portfolio work, not just notes"
          subtitle="Each project is chosen to demonstrate practical development skill and interview-ready thinking."
          align="center"
        />
        <Grid columns="three">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
