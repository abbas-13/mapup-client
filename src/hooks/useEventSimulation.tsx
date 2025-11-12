import { useState, useRef, useCallback, useEffect } from "react";
import { FleetEvent, Trip } from "../types/events";

export const useEventSimulation = (events: FleetEvent[], speed: number = 1) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [processedEvents, setProcessedEvents] = useState<FleetEvent[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();
  const startTimeRef = useRef<Date>();

  const startSimulation = useCallback(() => {
    if (events.length === 0) return;

    setIsPlaying(true);
    startTimeRef.current = new Date();
    const firstEventTime = new Date(events[0].timestamp);

    intervalRef.current = setInterval(() => {
      if (!startTimeRef.current) return;

      const elapsedRealTime = Date.now() - startTimeRef.current.getTime();
      const simulatedTime = new Date(
        firstEventTime.getTime() + elapsedRealTime * speed
      );

      setCurrentTime(simulatedTime);

      // Process events that should have occurred by this simulated time
      const newEvents = events.filter(
        (event) =>
          new Date(event.timestamp) <= simulatedTime &&
          !processedEvents.find((pe) => pe.event_id === event.event_id)
      );

      if (newEvents.length > 0) {
        setProcessedEvents((prev) => [...prev, ...newEvents]);
      }

      // Stop if all events are processed
      if (processedEvents.length + newEvents.length >= events.length) {
        stopSimulation();
      }
    }, 1000 / speed); // Update every second divided by speed
  }, [events, processedEvents.length, speed]);

  const stopSimulation = useCallback(() => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const resetSimulation = useCallback(() => {
    stopSimulation();
    setProcessedEvents([]);
    setCurrentTime(new Date());
  }, [stopSimulation]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    currentTime,
    processedEvents,
    isPlaying,
    startSimulation,
    stopSimulation,
    resetSimulation,
    progress:
      events.length > 0 ? (processedEvents.length / events.length) * 100 : 0,
  };
};
