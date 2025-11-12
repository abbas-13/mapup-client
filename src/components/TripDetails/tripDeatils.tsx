import React from "react";
import { Trip } from "../../types/events";
import "./TripDetails.css";

interface TripDetailsProps {
  trip: Trip;
}

export const TripDetails: React.FC<TripDetailsProps> = ({ trip }) => {
  // Count different types of events
  const speedViolations = trip.events.filter(
    (e) => e.event_type === "speed_violation"
  ).length;
  const deviceIssues = trip.events.filter(
    (e) => e.event_type === "device_error"
  ).length;
  const signalProblems = trip.events.filter(
    (e) => e.event_type === "signal_lost" || e.event_type === "signal_recovered"
  ).length;

  return (
    <div className="trip-details">
      <h3>Trip Details: {trip.trip_id}</h3>

      <div className="detail-section">
        <h4>Status & Progress</h4>
        <div className="detail-grid">
          <div>
            Status:{" "}
            <span className={`status ${trip.status}`}>{trip.status}</span>
          </div>
          <div>Progress: {trip.progress.toFixed(1)}%</div>
          <div>Vehicle: {trip.vehicle_id}</div>
          <div>
            Distance: {trip.distance_travelled_km.toFixed(1)} /{" "}
            {trip.planned_distance_km} km
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h4>Current Position</h4>
        <div className="detail-grid">
          <div>Latitude: {trip.current_location.lat.toFixed(6)}</div>
          <div>Longitude: {trip.current_location.lng.toFixed(6)}</div>
          <div>Speed: {trip.current_speed.toFixed(1)} km/h</div>
          <div>Last Update: {new Date(trip.last_update).toLocaleString()}</div>
        </div>
      </div>

      <div className="detail-section">
        <h4>Alerts & Issues</h4>
        <div className="alerts-grid">
          <div className={`alert-item ${speedViolations > 0 ? "warning" : ""}`}>
            Speed Violations: {speedViolations}
          </div>
          <div className={`alert-item ${deviceIssues > 0 ? "warning" : ""}`}>
            Device Issues: {deviceIssues}
          </div>
          <div className={`alert-item ${signalProblems > 0 ? "warning" : ""}`}>
            Signal Problems: {signalProblems}
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h4>Recent Events</h4>
        <div className="event-list">
          {trip.events
            .slice(-10)
            .reverse()
            .map(
              (
                event // Show last 10 events, newest first
              ) => (
                <div key={event.event_id} className="event-item">
                  <div className="event-type">{event.event_type}</div>
                  <div className="event-time">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </div>
                  {event.event_type === "location_ping" && (
                    <div>Speed: {event.movement.speed_kmh} km/h</div>
                  )}
                </div>
              )
            )}
        </div>
      </div>
    </div>
  );
};
