import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import "./ui.css";

type CourseCardProps = {
  title: string;
  label: string;
  description: string;
  meta: string;
  tone?: "accent" | "warm" | "cool";
};

export function CourseCard({ title, label, description, meta, tone = "accent" }: CourseCardProps) {
  return (
    <Card className="course-card">
      <Badge tone={tone}>{label}</Badge>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="course-card__footer">
        <span>{meta}</span>
        <Button href="#pricing" variant="ghost">
          View
        </Button>
      </div>
    </Card>
  );
}
