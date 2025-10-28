import React from "react";
import MoodChart from "../components/MoodChart";

export default function Dashboard() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Your Progress</h2>
      <MoodChart />
    </div>
  );
}
