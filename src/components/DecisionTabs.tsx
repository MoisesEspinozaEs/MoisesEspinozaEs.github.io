import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface Decision {
  id: string;
  label: string;
  icon: string;
  title: string;
  meta: string;
  body: string[];
  tags: string[];
}

interface Props {
  decisions: Decision[];
}

export default function DecisionTabs({ decisions }: Props) {
  const [activeId, setActiveId] = useState(decisions[0]?.id ?? "");
  const active = decisions.find((d) => d.id === activeId) ?? decisions[0];

  return (
    <div className="interactive-decisions">
      {/* Left tab menu */}
      <div className="decision-tabs">
        {decisions.map((d) => (
          <button
            key={d.id}
            className={`decision-tab-btn${d.id === activeId ? " active" : ""}`}
            onClick={() => setActiveId(d.id)}
          >
            <span className="decision-tab-icon">{d.icon}</span>
            {d.label}
          </button>
        ))}
      </div>

      {/* Right content panel */}
      <div className="decision-content glass">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="decision-pane active"
          >
            <h3>{active.title}</h3>
            <p className="decision-meta">{active.meta}</p>
            <hr />
            {active.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <div className="tech-stack-used">
              {active.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
