import { FleetEvent } from "../types/events";

export const loadEvents = async (): Promise<FleetEvent[]> => {
  try {
    const responses = await Promise.all([
      fetch("/data/cross-country-trip.json"),
      fetch("/data/urban-delivery.json"),
      fetch("/data/mountain-route-cancelled.json"),
      fetch("/data/southern-technical.json"),
      fetch("/data/regional-logistics.json"),
    ]);

    const eventArrays = await Promise.all(
      responses.map((response) => response.json())
    );

    // Combine and sort all events by timestamp
    const allEvents = eventArrays.flat();
    return allEvents.sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  } catch (error) {
    console.error("Error loading events:", error);
    return [];
  }
};
