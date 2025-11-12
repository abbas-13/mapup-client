export interface Location {
  lat: number;
  lng: number;
  accuracy_meters?: number;
  altitude_meters?: number;
}

export interface Movement {
  speed_kmh: number;
  heading_degrees: number;
  moving: boolean;
}

export interface Device {
  battery_level: number;
  charging: boolean;
}

export interface BaseEvent {
  event_id: string;
  event_type: string;
  timestamp: string;
  vehicle_id: string;
  trip_id: string;
  location: Location;
  movement: Movement;
  distance_travelled_km: number;
  signal_quality: string;
  device: Device;
  overspeed: boolean;
}

export interface TripStartedEvent extends BaseEvent {
  event_type: "trip_started";
  planned_distance_km: number;
  estimated_duration_hours: number;
}

export interface TripCompletedEvent extends BaseEvent {
  event_type: "trip_completed";
  total_distance_km: number;
  duration_minutes: number;
  fuel_consumed_percent: number;
}

export interface LocationPingEvent extends BaseEvent {
  event_type: "location_ping";
}

// Add other event types similarly...

export type FleetEvent =
  | TripStartedEvent
  | TripCompletedEvent
  | LocationPingEvent;
// | ... other event types;

export interface Trip {
  trip_id: string;
  vehicle_id: string;
  status: "active" | "completed" | "cancelled" | "not_started";
  progress: number;
  current_location: Location;
  current_speed: number;
  last_update: string;
  planned_distance_km: number;
  distance_travelled_km: number;
  events: FleetEvent[];
  start_time?: string;
  end_time?: string;
}

export interface FleetMetrics {
  total_trips: number;
  active_trips: number;
  completed_trips: number;
  cancelled_trips: number;
  average_speed: number;
  total_distance: number;
  trips_over_50_percent: number;
  trips_over_80_percent: number;
  alerts_count: number;
}
