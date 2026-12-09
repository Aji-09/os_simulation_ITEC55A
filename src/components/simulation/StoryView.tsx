import type { ReactNode } from "react";
import { scenario } from "../../data/scenarios";

const person = (
  <>
    <circle cx="24" cy="14" r="8" />
    <path d="M8 44c0-22 32-22 32 0" />
  </>
);

// One icon per OS term. Unknown terms fall back to a medical cross.
const ICONS: Record<string, ReactNode> = {
  "Process": person,
  "CPU": (
    <>
      {person}
      <path d="M24 28v12M18 34h12" />
    </>
  ),
  "Ready Queue": <path d="M8 8v24h14v10M8 42V32M28 8v24h14v10M28 42V32" />,
  "FCFS": <path d="M6 14h10M6 24h10M6 34h10M22 10v28M22 24h20l-6-6M42 24l-6 6" />,
  "Round Robin (Quantum)": (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 14v10l7 5" />
    </>
  ),
  "Context Switch": <path d="M8 16h28l-7-8M40 32H12l7 8" />,
  "I/O Waiting": <path d="M18 6h12M20 6v14L9 40q-1 3 3 3h24q4 0 3-3L28 20V6M14 31h20" />,
  "Thread": <path d="M4 26h10l5-14 9 26 5-12h11" />,
  "Kernel": <path d="M24 4l16 7v12c0 11-8 17-16 21C16 40 8 34 8 23V11zM24 15v16M16 23h16" />,
};

const FALLBACK = <path d="M19 9h10v10h10v10H29v10H19V29H9V19h10z" />;

export function StoryView() {
  return (
    <div className="card story-view-card">
      <div className="card-header">
        <div>
          <h3>Real-World Analogy: {scenario.name}</h3>
          <p className="subtitle">{scenario.description}</p>
        </div>
      </div>
      <div className="card-body">
        <div className="story-grid">
          {scenario.mappings.map((item, idx) => (
            <article key={idx} className="story-card">
              <div className="story-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="44" height="44" fill="none"
                     stroke="currentColor" strokeWidth="2.5"
                     strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[item.osTerm] || FALLBACK}
                </svg>
              </div>
              <span className="story-os-label">{item.osTerm}</span>
              <h4 className="story-entity">{item.storyTerm}</h4>
              <p className="story-desc">{item.explanation}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
