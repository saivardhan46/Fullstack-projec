import React from "react";
import Progress from "./Progress";

export default function Dashboard({ user }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, {user} 👋</h2>
      <p>Track your learning outcomes below</p>

      <Progress subject="React Basics" progress={80} />
      <Progress subject="UI Design" progress={60} />
      <Progress subject="Deployment" progress={40} />
    </div>
  );
}