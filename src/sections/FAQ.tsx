import { Container } from "../components/ui/Container";
import { FAQItem } from "../components/ui/FAQItem";
import { Heading } from "../components/ui/Heading";
import { Section } from "../components/ui/Section";
import "./sections.css";

const faqs = [
  {
    question: "Is this beginner-friendly?",
    answer: "Yes. The beginner path starts with fundamentals and gradually moves into real projects.",
  },
  {
    question: "Do I get lifetime access?",
    answer: "Yes. Once enrolled, you can revisit lessons and projects whenever you need them.",
  },
  {
    question: "Is certificate included?",
    answer: "Yes. Each completed course includes a certificate you can add to your profile.",
  },
  {
    question: "Can I access on mobile?",
    answer: "Yes. Lessons are accessible on mobile, tablet, and desktop screens.",
  },
  {
    question: "Is there doubt support?",
    answer: "Yes. Bundle students get access to guided doubt support and community discussions.",
  },
  {
    question: "Are updates included?",
    answer: "Yes. Course updates are included so your learning stays aligned with modern development.",
  },
];

export function FAQ() {
  return (
    <Section id="faq">
      <Container>
        <Heading
          eyebrow="FAQ"
          title="Common questions before you join"
          subtitle="Everything you need to know about access, support, certificates, and updates."
          align="center"
        />
        <div className="faq__list">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
