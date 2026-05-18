import { Container } from "../components/ui/Container";
import { Logo } from "../components/ui/Logo";
import { Section } from "../components/ui/Section";
import "./sections.css";

const links = ["Courses", "Paths", "Demo", "Pricing", "Support"];

export function Footer() {
  return (
    <footer className="footer">
      <Section variant="compact">
        <Container className="footer__grid">
          <a href="#top" aria-label="DevLaunch Academy home">
            <Logo />
          </a>
          <nav className="footer__links" aria-label="Footer navigation">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`}>
                {link}
              </a>
            ))}
          </nav>
        </Container>
      </Section>
    </footer>
  );
}
