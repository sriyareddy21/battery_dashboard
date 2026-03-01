import React, { useState } from "react";
import OverviewPanel from "./components/OverviewPanel";
import SoCChart from "./components/SoCChart";
import VoltageChart from "./components/VoltageChart";
import batteryResponse from "./data/batteryData.json";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const batteryData = batteryResponse?.data || [];

  const switchTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`${theme} container`}>
      <button className="theme-btn" onClick={switchTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

      <h1>Battery Telemetry Dashboard</h1>

      <OverviewPanel data={batteryData} />
      <SoCChart data={batteryData} />
      <VoltageChart data={batteryData} />
    </div>
  );
}

export default App;