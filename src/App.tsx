import { useState, useEffect } from "react";
import { Dashboard } from "./components/dashboard";
import { loadEvents } from "./utils/dataLoader";
import { FleetEvent } from "./types/events";
import "./App.css";

function App() {
  const [events, setEvents] = useState<FleetEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      const loadedEvents = await loadEvents();
      setEvents(loadedEvents);
      setLoading(false);
    };

    initializeData();
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" />
        <p>Loading fleet data...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Dashboard events={events} />
    </div>
  );
}

export default App;
