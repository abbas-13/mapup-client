import React from "react";
import { Trip } from "../../types/events";
import "./TripList.css";

interface TripListProps {
  trips: Trip[];
  selectedTripId: string | null;
  onTripSelect: (tripId: string) => void;
}

export const TripList: React.FC<TripListProps> = ({
  trips,
  selectedTripId,
  onTripSelect,
}) => {
  const getStatusColor = (status: Trip["status"]) => {
    switch (status) {
      case "active":
        return "#22c55e";
      case "completed":
        return "#3b82f6";
      case "cancelled":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="trip-list">
      <h3>Active Trips</h3>
      <div className="trip-cards">
        {trips.map((trip) => (
          <div
            key={trip.trip_id}
            className={`trip-card ${
              selectedTripId === trip.trip_id ? "selected" : ""
            }`}
            onClick={() => onTripSelect(trip.trip_id)}
          >
            <div className="trip-header">
              <span className="trip-id">{trip.trip_id}</span>
              <span
                className="status-indicator"
                style={{ backgroundColor: getStatusColor(trip.status) }}
              />
            </div>

            <div className="trip-info">
              <div className="info-row">
                <span>Vehicle:</span>
                <span>{trip.vehicle_id}</span>
              </div>

              <div className="info-row">
                <span>Progress:</span>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${trip.progress}%` }}
                  />
                  <span className="progress-text">
                    {trip.progress.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="info-row">
                <span>Distance:</span>
                <span>
                  {trip.distance_travelled_km.toFixed(1)} /{" "}
                  {trip.planned_distance_km || "?"} km
                </span>
              </div>

              <div className="info-row">
                <span>Speed:</span>
                <span>{trip.current_speed.toFixed(1)} km/h</span>
              </div>

              <div className="info-row">
                <span>Last Update:</span>
                <span>{new Date(trip.last_update).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
