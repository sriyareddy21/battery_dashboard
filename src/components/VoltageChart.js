import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const VoltageChart = ({ data }) => {
  const formatted = data.map(item => ({
    ...item,
    timeFormatted: new Date(item.time).toLocaleString()
  }));

  return (
    <div className="chart-container">
      <h2>Voltage Over Time</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="timeFormatted"
            tick={{ fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="battery_voltage"
            stroke="#52c41a"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VoltageChart;