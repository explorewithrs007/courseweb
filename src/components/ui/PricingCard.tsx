import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import "./ui.css";

type PricingCardProps = {
  title: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export function PricingCard({
  title,
  price,
  description,
  features,
  cta,
  featured = false,
}: PricingCardProps) {
  return (
    <Card featured={featured} className="pricing-card">
      <div className="pricing-card__top">
        {featured ? <Badge tone="warm">Best value</Badge> : <Badge tone="neutral">Flexible</Badge>}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <strong className="pricing-card__price">{price}</strong>
      <ul>
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <Button href="#demo" variant={featured ? "primary" : "secondary"}>
        {cta}
      </Button>
    </Card>
  );
}
