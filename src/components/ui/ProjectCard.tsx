import { Card } from "./Card";
import "./ui.css";

type ProjectCardProps = {
  title: string;
  skill: string;
};

export function ProjectCard({ title, skill }: ProjectCardProps) {
  return (
    <Card className="project-card">
      <span className="project-card__icon" aria-hidden="true">
        {title.slice(0, 2).toUpperCase()}
      </span>
      <h3>{title}</h3>
      <p>{skill}</p>
    </Card>
  );
}
