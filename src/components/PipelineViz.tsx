const stages = [
  { label: "INGEST",      tools: ["Kafka", "Kinesis", "Pub/Sub", "Event Hubs"], color: "#ff6b35" },
  { label: "STORE",       tools: ["S3", "ADLS", "GCS", "Iceberg", "Delta"],     color: "#8b5cf6" },
  { label: "PROCESS",     tools: ["Spark", "dbt", "Glue", "Beam"],              color: "#4a9eff" },
  { label: "ORCHESTRATE", tools: ["Airflow", "Databricks", "Composer"],         color: "#22c55e" },
  { label: "SERVE",       tools: ["Athena", "BigQuery", "Grafana", "Streamlit"],color: "#f59e0b" },
];

export default function PipelineViz() {
  return (
    <div className="pipeline-viz">
      <div className="pipeline-header">
        <span className="pipeline-title">end-to-end data pipeline</span>
        <span className="pipeline-live">● live</span>
      </div>

      {stages.map((stage, i) => (
        <div key={stage.label}>
          <div
            className="pipe-stage"
            style={{
              borderLeftColor: stage.color,
              background: stage.color + "0d",
            } as React.CSSProperties}
          >
            <div className="pipe-body">
              <span className="pipe-label" style={{ color: stage.color }}>
                {stage.label}
              </span>
              <div className="pipe-tools">
                {stage.tools.map((t) => (
                  <span key={t} className="pipe-tool">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {i < stages.length - 1 && (
            <div className="pipe-connector">
              <div className="pipe-line" />
              <span
                className="pipe-dot pipe-dot-a"
                style={{ background: stage.color }}
              />
              <span
                className="pipe-dot pipe-dot-b"
                style={{ background: stage.color }}
              />
            </div>
          )}
        </div>
      ))}

      <div className="pipeline-footer">
        <span className="pipe-cloud-badge aws">AWS</span>
        <span className="pipe-cloud-badge gcp">GCP</span>
        <span className="pipe-cloud-badge azure">Azure</span>
        <span className="pipe-cloud-badge db">Databricks</span>
        <span className="pipe-cloud-badge sf">Snowflake</span>
      </div>
    </div>
  );
}
