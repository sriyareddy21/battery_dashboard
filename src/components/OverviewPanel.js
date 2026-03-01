import React from "react";
import StatusCard from "./StatusCard";

const OverviewPanel = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>Loading battery data...</p>;
  }

  const latest = data[data.length - 1];

  const avgSoc =
    data.reduce((sum, item) => sum + (item.soc || 0), 0) /
    data.length;

  return (
    <div className="card-container">
      <StatusCard
        title="State of Charge"
        value={`${latest.soc ?? "N/A"}%`}
        alert={latest.soc < 20}
      />

      <StatusCard
        title="Average SoC"
        value={`${avgSoc.toFixed(1)}%`}
      />

      <StatusCard
        title="State of Health"
        value={`${latest.soh ?? "N/A"}%`}
      />

      <StatusCard
        title="Voltage"
        value={
          latest.battery_voltage !== undefined
            ? `${latest.battery_voltage} V`
            : "N/A"
        }
      />

      <StatusCard
        title="Current"
        value={
          latest.current !== undefined
            ? `${latest.current} A`
            : "N/A"
        }
      />

      <StatusCard
        title="Temperature"
        value={
          latest.battery_temp !== null &&
          latest.battery_temp !== undefined
            ? `${latest.battery_temp} °C`
            : "N/A"
        }
        alert={latest.battery_temp > 45}
      />

      <StatusCard
        title="Charge Cycles"
        value={latest.charge_cycle ?? "N/A"}
      />
    </div>
  );
};

export default OverviewPanel;