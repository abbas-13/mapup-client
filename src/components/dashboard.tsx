import { useState } from "react";

const Dashboard = () => {
  const [activeView, setActiveView] = useState("summary");
  const [filters, setFilters] = useState({});

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Fleet Tracking Dashboard</h1>
        <nav className="view-tabs">
          <button
            className={activeView === "summary" ? "active" : ""}
            onClick={() => setActiveView("summary")}
          >
            Trip Summary
          </button>
          <button
            className={activeView === "events" ? "active" : ""}
            onClick={() => setActiveView("events")}
          >
            All Events
          </button>
          <button
            className={activeView === "analytics" ? "active" : ""}
            onClick={() => setActiveView("analytics")}
          >
            Analytics
          </button>
        </nav>
      </header>

      <main className="dashboard-main"></main>
    </div>
  );
};

export default Dashboard;
