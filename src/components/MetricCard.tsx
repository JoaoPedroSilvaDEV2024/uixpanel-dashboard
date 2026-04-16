interface Props {
  title: string
  value: string
}

export default function MetricCard({ title, value }: Props) {
  return (
    <div className="card p-3 metric-card">
      <h6>{title}</h6>
      <h3>{value}</h3>
    </div>
  )
}