import { Container } from "../components/ui/Container";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { PricingCard } from "../components/ui/PricingCard";
import { Section } from "../components/ui/Section";

export function Pricing() {
  return (
    <Section id="pricing" variant="muted">
      <Container>
        <Heading
          eyebrow="Pricing"
          title="Pick a course now or unlock the full roadmap"
          subtitle="Start with a single course or get the complete developer bundle for a guided end-to-end path."
          align="center"
        />
        <Grid columns="two">
          <PricingCard
            title="Individual Courses"
            price="$49"
            description="Choose the exact course you need for your next skill jump."
            features={["Lifetime access", "Project files included", "Certificate of completion"]}
            cta="Choose Course"
          />
          <PricingCard
            title="Complete Developer Bundle"
            price="$129"
            description="Get every course, project, path, and update in one career-focused bundle."
            features={[
              "All development courses",
              "All project tracks",
              "Interview prep modules",
              "Future course updates",
            ]}
            cta="Enroll in Bundle"
            featured
          />
        </Grid>
      </Container>
    </Section>
  );
}
