import React, { useState, useMemo } from "react";
import { useEventSimulation } from "../hooks/useEventSimulation";
import { useTripProcessor } from "../hooks/useEventSimulation";
import { FleetMetrics } from "../components/FleetMetrics/fleetMetrics";
import { TripList } from "../components/TripList/tripList";
import { TripDetails } from "../components/";
import { Map } from "../Map/Map";
import { Controls } from "../components/Controls/controls";
import { FleetEvent } from "../types/events";
import "./Dashboard.css";

interface DashboardProps {
  events: FleetEvent[];
}

export const Dashboard: React.FC<DashboardProps> = ({ events }) => {
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [simulationSpeed, setSimulationSpeed] = useState(1);

  const {
    currentTime,
    processedEvents,
    isPlaying,
    startSimulation,
    stopSimulation,
    resetSimulation,
    progress,
  } = useEventSimulation(events, simulationSpeed);

  const { trips, fleetMetrics } = useTripProcessor(processedEvents);

  const selectedTrip = useMemo(
    () =>
      selectedTripId
        ? trips.find((trip) => trip.trip_id === selectedTripId)
        : null,
    [trips, selectedTripId]
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Fleet Tracking Dashboard</h1>
        <Controls
          isPlaying={isPlaying}
          onPlay={startSimulation}
          onPause={stopSimulation}
          onReset={resetSimulation}
          speed={simulationSpeed}
          onSpeedChange={setSimulationSpeed}
          progress={progress}
          currentTime={currentTime}
        />
      </header>

      <div className="dashboard-content">
        <div className="metrics-section">
          <FleetMetrics metrics={fleetMetrics} />
        </div>

        <div className="main-content">
          <div className="map-section">
            <Map
              trips={trips}
              selectedTrip={selectedTrip}
              onTripSelect={setSelectedTripId}
            />
          </div>

          <div className="trips-section">
            <div className="trip-list-container">
              <TripList
                trips={trips}
                selectedTripId={selectedTripId}
                onTripSelect={setSelectedTripId}
              />
            </div>

            {selectedTrip && (
              <div className="trip-details-container">
                <TripDetails trip={selectedTrip} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
