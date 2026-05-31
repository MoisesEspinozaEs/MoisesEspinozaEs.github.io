import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  MarkerType,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// Animated data pipeline for the AWS project. Animated edges make the flow of
// data feel alive; the layout mirrors the medallion architecture.

const nodeBase = {
  color: "#e6edf3",
  border: "1px solid #283040",
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 12,
  fontFamily: "Inter, sans-serif",
  width: 150,
  textAlign: "center" as const,
};

function tile(bg: string) {
  return { ...nodeBase, background: bg };
}

const nodes: Node[] = [
  { id: "src", position: { x: 0, y: 120 }, data: { label: "Clickstream + Orders" }, style: tile("#1f2733"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "bronze", position: { x: 230, y: 120 }, data: { label: "S3 Bronze · raw" }, style: tile("#3d2f00"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "glue", position: { x: 460, y: 120 }, data: { label: "AWS Glue · Spark" }, style: tile("#2a1f3d"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "silver", position: { x: 690, y: 120 }, data: { label: "S3 Silver · Iceberg" }, style: tile("#33270a"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "dbt", position: { x: 920, y: 120 }, data: { label: "dbt · models + tests" }, style: tile("#3d1f15"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "gold", position: { x: 1150, y: 120 }, data: { label: "S3 Gold · marts" }, style: tile("#33270a"), sourcePosition: Position.Right, targetPosition: Position.Left },
  { id: "athena", position: { x: 1150, y: 10 }, data: { label: "Amazon Athena" }, style: tile("#2a1f3d"), sourcePosition: Position.Right, targetPosition: Position.Bottom },
  { id: "bi", position: { x: 1150, y: 230 }, data: { label: "Streamlit dashboard" }, style: tile("#3d1515"), targetPosition: Position.Top },
];

function edge(id: string, source: string, target: string, label?: string): Edge {
  return {
    id,
    source,
    target,
    label,
    animated: true,
    style: { stroke: "#ff6b35", strokeWidth: 2 },
    labelStyle: { fill: "#9aa7b8", fontSize: 11, fontFamily: "JetBrains Mono, monospace" },
    labelBgStyle: { fill: "#0d1117" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#ff6b35" },
  };
}

const edges: Edge[] = [
  edge("e1", "src", "bronze", "ingest"),
  edge("e2", "bronze", "glue"),
  edge("e3", "glue", "silver", "MERGE"),
  edge("e4", "silver", "dbt"),
  edge("e5", "dbt", "gold"),
  edge("e6", "gold", "athena", "query"),
  edge("e7", "athena", "bi"),
];

export default function PipelineFlow() {
  const defaultViewport = useMemo(() => ({ x: 20, y: 30, zoom: 0.72 }), []);
  return (
    <div style={{ height: 380, width: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        defaultViewport={defaultViewport}
        fitView
        proOptions={{ hideAttribution: true }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnScroll={false}
        zoomOnScroll={false}
      >
        <Background color="#283040" gap={20} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
