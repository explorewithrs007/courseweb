import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { Logo } from "../components/ui/Logo";
import "./sections.css";

const navItems = [
  { href: "#courses", label: "Courses" },
  { href: "#paths", label: "Paths" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="header">
      <Container className="header__inner">
        <a href="#top" aria-label="DevLaunch Academy home">
          <Logo />
        </a>
        <nav className="header__nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button href="#pricing" variant="secondary">
          Enroll Now
        </Button>
      </Container>
    </header>
  );
}
