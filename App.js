import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const soc = 65;

  const gaugeData = [
    { name: "SoC", value: soc, fill: "#00e5ff" },
  ];

  const trendData = [
    { time: "10:00", soc: 40 },
    { time: "10:05", soc: 45 },
    { time: "10:10", soc: 55 },
    { time: "10:15", soc: 60 },
    { time: "10:20", soc: 65 },
  ];

  return (
    <div className="container">
      {/* Sidebar */}
      <div className={`sidebar ${menuOpen ? "active" : ""}`}>
        <h2>🔋</h2>
        <ul>
          <li>Dashboard</li>
          <li>Analytics</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main */}
      <div className="main">
        {/* Navbar */}
        <div className="navbar">
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          <h1>Battery Telemetry Dashboard</h1>
          <div className="profile">Admin</div>
        </div>

        {/* Cards */}
        <div className="cards">
          <Card title="State of Charge" value="65%" />
          <Card title="State of Health" value="98%" />
          <Card title="Voltage" value="52.6V" />
          <Card title="Current" value="2A" />
          <Card title="Temperature" value="30°C" />
          <Card title="Charge Cycles" value="120" />
        </div>

        {/* Charts Section */}
        <div className="charts">
          {/* Gauge */}
          <div className="chart-card">
            <h3>Battery Level</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadialBarChart
                innerRadius="70%"
                outerRadius="100%"
                data={gaugeData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar
                  minAngle={15}
                  background
                  clockWise
                  dataKey="value"
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <h2>{soc}%</h2>
          </div>

          {/* Line Chart */}
          <div className="chart-card">
            <h3>SoC Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="soc"
                  stroke="#00e5ff"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

export default App;
