import "./ui.css";

type StatsCardProps = {
  value: string;
  label: string;
};

export function StatsCard({ value, label }: StatsCardProps) {
  return (
    <div className="stats-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
