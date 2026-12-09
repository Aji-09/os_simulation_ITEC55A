import { useSimulation } from "../../context/useSimulation";
import { useTheme } from "../../context/ThemeContext";

export function Header({ activeTab }: { activeTab: string }) {
  const { state, step } = useSimulation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="header-left">
        <div><div className="logo-badge" aria-label="Health center"></div></div>
        <div className="header-titles">
          <h1>Operating System Simulation</h1>
          <span className="course-code">ITEC55A Final Project - FCFS, Round Robin Simulation</span>
        </div>
      </div>

      <div className="header-center">
        <span className="current-view-badge">View: {activeTab.toUpperCase()}</span>
        <span className="health-scenario-tag">Scenario: Health Center</span>
      </div>

      <div className="header-right">
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-label="Toggle theme"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <span className="theme-icon">
            {theme === "dark" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </span>
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>

        <button
          className="btn-quick-step"
          onClick={() => step()}
          disabled={state.isComplete}
          title="Advance 1 simulation tick"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 19 22 12 13 5 13 19"></polygon>
            <polygon points="2 19 11 12 2 5 2 19"></polygon>
          </svg>
          Tick (T={state.currentTime})
        </button>
      </div>
    </header>
  );
}
