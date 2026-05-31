// Single source of truth for every project. The home grid and the project
// pages both read from here, so adding GCP/Azure later is just a new entry.

export type Status = "live" | "showcase";

export interface Metric {
  label: string;
  value: string;
}

export interface StackItem {
  name: string;
  /** devicon slug if available, else null (we render initials) */
  icon: string | null;
}

export interface Project {
  slug: string;
  cloud: "AWS" | "GCP" | "Azure";
  title: string;
  tagline: string;
  domain: string;
  status: Status;
  accent: string;
  hasLanding: boolean;
  summary: string;
  problem: string;
  metrics: Metric[];
  stack: StackItem[];
  highlights: string[];
  repo: string | null;
  screenshots: { src: string; caption: string }[];
}

export const projects: Project[] = [
  {
    slug: "aws-ecommerce-lakehouse",
    cloud: "AWS",
    title: "Real-Time E-Commerce Lakehouse",
    tagline:
      "Clickstream and orders into an Apache Iceberg medallion lakehouse, modeled with dbt, queried in Athena.",
    domain: "E-commerce",
    status: "live",
    accent: "#FF9900",
    hasLanding: true,
    summary:
      "A streaming lakehouse for an online store. Events land in seconds, get cleaned and modeled across bronze, silver and gold on Apache Iceberg, and become tables analysts query with plain SQL. Deployable end to end with one terraform apply.",
    problem:
      "Marketing needed clickstream numbers within minutes. Finance needed order data they could close the books on. A nightly batch served neither. The lakehouse gets raw events in fast and adds quality controls on top, at their own pace.",
    metrics: [
      { label: "Events processed", value: "5,000" },
      { label: "Silver sessions (Iceberg MERGE)", value: "4,987" },
      { label: "Revenue modeled in gold", value: "$123,848" },
      { label: "Data quality tests", value: "5 / 5 passed" },
    ],
    stack: [
      { name: "Amazon S3", icon: "amazonwebservices" },
      { name: "Apache Iceberg", icon: null },
      { name: "AWS Glue / Spark", icon: "apachespark" },
      { name: "dbt", icon: null },
      { name: "Amazon Athena", icon: "amazonwebservices" },
      { name: "Airflow", icon: "apacheairflow" },
      { name: "Terraform", icon: "terraform" },
      { name: "Python", icon: "python" },
    ],
    highlights: [
      "Streaming-vs-batch split on purpose: Flink only where sessionization needs state, dbt for everything that does not.",
      "Iceberg MERGE so re-runs correct rows instead of duplicating, plus time travel for audits.",
      "Quality gate that fails closed: bad numbers never reach a dashboard.",
      "A terraform toggle between a cheap batch path and a full streaming path.",
    ],
    repo: "https://github.com/MoisesEspinozaEs/aws-ecommerce-lakehouse",
    screenshots: [
      { src: "/projects/aws/03-athena-results.png", caption: "Gold mart queried in Athena" },
      { src: "/projects/aws/05-dbt-tests.png", caption: "dbt data quality tests passing" },
      { src: "/projects/aws/06-dashboard_1.png", caption: "Streamlit analytics dashboard" },
    ],
  },
  {
    slug: "gcp-iot-streaming",
    cloud: "GCP",
    title: "IoT Telemetry Streaming Analytics",
    tagline:
      "Device telemetry through Pub/Sub and Dataflow into BigQuery, with honest late and duplicate handling.",
    domain: "IoT / Telemetry",
    status: "showcase",
    accent: "#4285F4",
    hasLanding: false,
    summary:
      "Thousands of devices reporting every few seconds. Pub/Sub plus Dataflow window, dedupe and enrich the stream into BigQuery, modeled with dbt and served to Looker Studio.",
    problem:
      "IoT data arrives late, out of order and sometimes twice. The pipeline has to be honest about that instead of quietly losing readings.",
    metrics: [
      { label: "Ingestion", value: "Pub/Sub" },
      { label: "Processing", value: "Dataflow (Beam)" },
      { label: "Warehouse", value: "BigQuery" },
      { label: "Status", value: "Architecture + code" },
    ],
    stack: [
      { name: "Pub/Sub", icon: "googlecloud" },
      { name: "Dataflow / Beam", icon: "googlecloud" },
      { name: "BigQuery", icon: "googlecloud" },
      { name: "dbt", icon: null },
      { name: "Looker Studio", icon: "googlecloud" },
      { name: "Terraform", icon: "terraform" },
    ],
    highlights: [
      "Allowed lateness and watermarks so late readings land in the right window.",
      "Dedup turns Pub/Sub at-least-once delivery into effectively-once.",
      "A dead-letter table so nothing is ever silently dropped.",
    ],
    repo: null,
    screenshots: [],
  },
  {
    slug: "azure-fintech-lakehouse",
    cloud: "Azure",
    title: "Fintech Risk & Fraud Lakehouse",
    tagline:
      "Transactions scored for fraud with Delta Live Tables on Databricks, governed by Unity Catalog.",
    domain: "Fintech",
    status: "showcase",
    accent: "#0078D4",
    hasLanding: false,
    summary:
      "A payments platform scoring transactions for risk in near real time, with an immutable audit trail and full lineage. Event Hubs into Databricks Delta Live Tables across the medallion layers, served to Power BI.",
    problem:
      "Fraud teams need near real-time scoring. Risk and compliance need a complete, lineage-tracked history they can defend in an audit. The medallion lakehouse serves both from the same data.",
    metrics: [
      { label: "Ingestion", value: "Event Hubs" },
      { label: "Processing", value: "Databricks DLT" },
      { label: "Governance", value: "Unity Catalog" },
      { label: "Status", value: "Architecture + code" },
    ],
    stack: [
      { name: "Event Hubs", icon: "azure" },
      { name: "Databricks", icon: null },
      { name: "Delta Lake", icon: null },
      { name: "Unity Catalog", icon: null },
      { name: "Power BI", icon: null },
      { name: "Terraform", icon: "terraform" },
    ],
    highlights: [
      "DLT expectations: drop the clearly invalid, flag the suspicious (that is the fraud signal).",
      "Immutable bronze as the regulatory audit trail.",
      "Unity Catalog lineage traces any number back to its raw event.",
    ],
    repo: null,
    screenshots: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
