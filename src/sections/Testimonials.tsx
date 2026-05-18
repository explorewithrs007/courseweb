import { Container } from "../components/ui/Container";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { Section } from "../components/ui/Section";
import { TestimonialCard } from "../components/ui/TestimonialCard";

const testimonials = [
  {
    quote: "I finally understood React because the lessons tied every concept to an actual feature.",
    name: "Aarav Mehta",
    result: "Frontend developer offer",
  },
  {
    quote: "The DSA path made interviews feel less random. I knew what pattern to reach for.",
    name: "Nisha Rao",
    result: "Cleared 4 technical rounds",
  },
  {
    quote: "My portfolio went from tutorial copies to real apps I could confidently explain.",
    name: "Kabir Sethi",
    result: "Freelance client projects",
  },
];

export function Testimonials() {
  return (
    <Section variant="muted">
      <Container>
        <Heading
          eyebrow="Student results"
          title="Learners are turning practice into visible outcomes"
          subtitle="Practical courses help students build confidence, portfolios, and interview momentum."
        />
        <Grid columns="three">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
