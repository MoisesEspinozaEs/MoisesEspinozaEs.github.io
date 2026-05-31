import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface ArchStep {
  num: string;
  title: string;
  subtitle: string;
  color: string;
  activeColor: string;
  borderActive: string;
  shadow: string;
}

interface Props {
  steps: ArchStep[];
  diagramSrc: string;
  diagramAlt: string;
  codeSnippet: string;
}

export default function ArchitectureShowcase({ steps, diagramSrc, diagramAlt, codeSnippet }: Props) {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState<"diagram" | "code">("diagram");

  return (
    <div className="architecture-layout">
      {/* Horizontal step menu */}
      <div className="steps-menu-horizontal">
        {steps.map((step, i) => (
          <button
            key={step.num}
            className={`step-link${i === activeStep ? " active" : ""}`}
            style={
              i === activeStep
                ? {
                    background: `${step.activeColor}`,
                    borderColor: step.borderActive,
                    boxShadow: step.shadow,
                  }
                : {}
            }
            onClick={() => setActiveStep(i)}
          >
            <div className="step-header">
              <span
                className="step-num-circle"
                style={
                  i === activeStep
                    ? { background: step.borderActive, color: "#fff", borderColor: step.borderActive }
                    : { background: step.activeColor, color: step.color, borderColor: step.color }
                }
              >
                {step.num}
              </span>
              <h4 style={{ color: i === activeStep ? step.color : undefined }}>{step.title}</h4>
            </div>
            <p>{step.subtitle}</p>
          </button>
        ))}
      </div>

      {/* Showcase panel */}
      <div className="showcase-panel glass">
        <div className="panel-header">
          <button
            className={`panel-tab${activeTab === "diagram" ? " active" : ""}`}
            onClick={() => setActiveTab("diagram")}
          >
            ⬡ System Diagram
          </button>
          <button
            className={`panel-tab${activeTab === "code" ? " active" : ""}`}
            onClick={() => setActiveTab("code")}
          >
            ◈ Transformation Code
          </button>
        </div>
        <div className="panel-body">
          <AnimatePresence mode="wait">
            {activeTab === "diagram" ? (
              <motion.div
                key="diagram"
                className="showcase-content active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="image-wrapper">
                  <img src={diagramSrc} alt={diagramAlt} className="zoom-image" loading="lazy" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code"
                className="showcase-content active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <pre
                  className="showcase-code-box"
                  dangerouslySetInnerHTML={{ __html: codeSnippet }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
