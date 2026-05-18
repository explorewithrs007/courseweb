import { Badge } from "./Badge";
import "./ui.css";

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Course dashboard preview">
      <div className="hero-visual__bar">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-visual__content">
        <Badge tone="accent">Full stack roadmap</Badge>
        <div className="hero-visual__module">
          <strong>React Job Board App</strong>
          <span>Components, hooks, routing, auth, deployment</span>
          <div className="hero-visual__progress">
            <span />
          </div>
        </div>
        <div className="hero-visual__rows">
          <span>HTML CSS JavaScript</span>
          <span>React + APIs</span>
          <span>DSA interview prep</span>
        </div>
      </div>
    </div>
  );
}
