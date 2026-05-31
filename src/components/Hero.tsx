import { useEffect, useRef } from "react";
import gsap from "gsap";
import PipelineViz from "./PipelineViz";

const IconArrowDown = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const IconLinkedIn = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconEnvelope = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-photo", { scale: 0.8, autoAlpha: 0, duration: 0.7 })
        .from(".hero-line", { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, "-=0.4")
        .from(".hero-bio", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.3")
        .from(".hero-cta", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, "-=0.2")
        .from(".hero-card", { y: 30, autoAlpha: 0, duration: 0.7 }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="hero-grid">
      {/* Left: profile + text */}
      <div className="hero-left">
        <div className="hero-photo photo-ring">
          <img
            src="/perfil_photo.png"
            alt="Moises Espinoza Estrada"
            className="photo-img"
          />
        </div>

        <p className="hero-line hero-role-badge">Senior Data Engineer</p>
        <h1 className="hero-line hero-name">
          Moises Espinoza<br />Estrada
        </h1>

        <div className="hero-bio hero-bio-text">
          <p>
            Data Engineer with a background in Mechatronics Engineering. I design end-to-end
            pipelines that are robust, scalable, and production-ready, working across AWS, GCP,
            and Azure with Databricks, Snowflake, Spark, Airflow, and dbt. I build Lakehouse and
            Medallion architectures in Python and SQL, and currently lead a data engineering team
            at a multinational company.
          </p>
          <p>
            On the governance side, I work with data lineage, masking policies, and RBAC. I also
            develop generative AI solutions, including conversational assistants that query internal
            corporate data and surface insights for executive decision-making, always under strict
            security controls.
          </p>
        </div>

        <div className="hero-ctas">
          <a href="#projects" className="hero-cta cta-primary">
            <IconArrowDown /> View projects
          </a>
        </div>
      </div>

      {/* Right: pipeline visualization */}
      <div className="hero-card hero-pipeline-wrapper">
        <PipelineViz />
      </div>
    </div>
  );
}
