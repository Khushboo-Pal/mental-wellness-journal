import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import { moodData } from "../utils/fakeData";

export default function MoodChart() {
  return (
    <LineChart width={600} height={300} data={moodData}>
      <Line type="monotone" dataKey="mood" stroke="#14b8a6" strokeWidth={3} />
      <CartesianGrid stroke="#444" />
      <XAxis dataKey="day" stroke="#ccc" />
      <YAxis stroke="#ccc" />
      <Tooltip />
    </LineChart>
  );
}
