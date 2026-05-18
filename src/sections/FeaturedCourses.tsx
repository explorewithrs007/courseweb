import { Container } from "../components/ui/Container";
import { CourseCard } from "../components/ui/CourseCard";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { Section } from "../components/ui/Section";

const courses = [
  {
    title: "Web Development From Scratch",
    label: "Beginner",
    description: "Build strong fundamentals across HTML, CSS, JavaScript, APIs, Git, and deployment.",
    meta: "42 lessons",
    tone: "accent" as const,
  },
  {
    title: "React Full Guide",
    label: "Frontend",
    description: "Master components, hooks, state, routing, forms, performance, and production patterns.",
    meta: "56 lessons",
    tone: "cool" as const,
  },
  {
    title: "DSA Mastery",
    label: "Interview",
    description: "Practice arrays, strings, recursion, trees, graphs, dynamic programming, and patterns.",
    meta: "38 lessons",
    tone: "warm" as const,
  },
];

export function FeaturedCourses() {
  return (
    <Section id="courses" variant="muted">
      <Container>
        <Heading
          eyebrow="Featured courses"
          title="Structured courses for real developer progress"
          subtitle="Start from fundamentals, ship React projects, and prepare for technical interviews with a guided path."
          align="center"
        />
        <Grid columns="three">
          {courses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
