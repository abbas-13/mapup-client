import React from "react";
import "./Controls.css";

interface ControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  progress: number;
  currentTime: Date;
}

export const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  onPlay,
  onPause,
  onReset,
  speed,
  onSpeedChange,
  progress,
  currentTime,
}) => {
  const speedOptions = [
    { value: 0.5, label: "0.5x" },
    { value: 1, label: "1x" },
    { value: 2, label: "2x" },
    { value: 5, label: "5x" },
    { value: 10, label: "10x" },
  ];

  return (
    <div className="controls">
      <div className="control-group">
        <button className="control-btn" onClick={isPlaying ? onPause : onPlay}>
          {isPlaying ? "⏸️" : "▶️"}
        </button>

        <button className="control-btn" onClick={onReset}>
          🔄
        </button>
      </div>

      <div className="control-group">
        <label>Speed:</label>
        <select
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="speed-select"
        >
          {speedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <span>Progress: {progress.toFixed(1)}%</span>
      </div>

      <div className="control-group">
        <span>Simulated Time: {currentTime.toLocaleString()}</span>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
};
