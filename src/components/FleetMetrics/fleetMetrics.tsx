import React from 'react';
import { FleetMetrics as FleetMetricsType } from '../../types/events';
import './FleetMetrics.css';

interface FleetMetricsProps {
  metrics: FleetMetricsType;
}

export const FleetMetrics: React.FC<FleetMetricsProps> = ({ metrics }) => {
  return (
    <div className="fleet-metrics">
      <div className="metric-card">
        <h3>Total Trips</h3>
        <div className="metric-value">{metrics.total_trips}</div>
      </div>
      
      <div className="metric-card">
        <h3>Active Trips</h3>
        <div className="metric-value active">{metrics.active_trips}</div>
      </div>
      
      <div className="metric-card">
        <h3>Completed</h3>
        <div className="metric-value completed">{metrics.completed_trips}</div>
      </div>
      
      <div className="metric-card">
        <h3>Progress > 50%</h3>
        <div className="metric-value">{metrics.trips_over_50_percent}</div>
      </div>
      
      <div className="metric-card">
        <h3>Progress > 80%</h3>
        <div className="metric-value">{metrics.trips_over_80_percent}</div>
      </div>
      
      <div className="metric-card">
        <h3>Alerts</h3>
        <div className="metric-value alerts">{metrics.alerts_count}</div>
      </div>
      
      <div className="metric-card">
        <h3>Avg Speed</h3>
        <div className="metric-value">{metrics.average_speed.toFixed(1)} km/h</div>
      </div>
      
      <div className="metric-card">
        <h3>Total Distance</h3>
        <div className="metric-value">{metrics.total_distance.toFixed(1)} km</div>
      </div>
    </div>
  );
};