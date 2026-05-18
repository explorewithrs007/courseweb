import { Card } from "./Card";
import "./ui.css";

type TestimonialCardProps = {
  quote: string;
  name: string;
  result: string;
};

export function TestimonialCard({ quote, name, result }: TestimonialCardProps) {
  return (
    <Card className="testimonial-card">
      <p>"{quote}"</p>
      <div>
        <strong>{name}</strong>
        <span>{result}</span>
      </div>
    </Card>
  );
}
