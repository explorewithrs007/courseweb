import { Badge } from "./Badge";
import { Card } from "./Card";
import { FeatureList } from "./FeatureList";
import "./ui.css";

type PathCardProps = {
  title: string;
  label: string;
  items: string[];
  tone?: "accent" | "warm" | "cool";
};

export function PathCard({ title, label, items, tone = "accent" }: PathCardProps) {
  return (
    <Card className="path-card">
      <Badge tone={tone}>{label}</Badge>
      <h3>{title}</h3>
      <FeatureList items={items} />
    </Card>
  );
}
