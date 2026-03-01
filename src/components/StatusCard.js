import React from "react";

const StatusCard = ({ title, value, alert }) => {
  return (
    <div className={`status-card ${alert ? "alert-card" : ""}`}>
      <h3>{title}</h3>
      <p className={alert ? "alert-text" : ""}>{value}</p>
    </div>
  );
};

export default StatusCard;