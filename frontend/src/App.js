import { useState } from "react";
import { LineChart, Line } from "recharts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function App() {
  const [data, setData] = useState(null);
  const [file, setFile] = useState(null);

  const loadDemo = async () => {
    const res = await fetch("http://127.0.0.1:5000/demo");
    const json = await res.json();
    setData(json);
  };
const uploadFile = async () => {
  if (!file) {
    alert("Please select a file first");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch("http://127.0.0.1:5000/upload", {
      method: "POST",
      body: formData,
    });

    const json = await res.json();
    setData(json);
  } catch (error) {
    console.error("Upload error:", error);
  }
};
const downloadReport = () => {
  if (!data) {
    alert("No data to download");
    return;
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = "loglens_report.json";
  a.click();
};
  // convert object → chart format
  const formatData = (obj) =>
    Object.entries(obj).map(([key, value]) => ({
      name: key,
      value: value,
    }));

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>🔐 LogLens Dashboard</h1>

      {/* ✅ STEP 13: Description */}
      <p style={{ color: "gray", marginBottom: "20px" }}>
        Analyze server logs to detect cyber attacks like SQL injection, XSS,
        brute force attempts, and more.
      </p>

      <button
        onClick={loadDemo}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "none",
          background: "#4CAF50",
          color: "white",
          cursor: "pointer",
        }}
      >
        Load Demo Data
      </button>
      <button
  onClick={downloadReport}
  style={{
    marginLeft: "10px",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  }}
>
  Download Report
</button>
<div style={{ marginTop: "20px" }}>
  <input
    type="file"
    onChange={(e) => setFile(e.target.files[0])}
  />

  <button
    onClick={uploadFile}
    style={{
      marginLeft: "10px",
      padding: "8px 15px",
      cursor: "pointer",
    }}
  >
    Upload Log File
  </button>
</div>
      {data && (
        <div style={{ marginTop: "30px" }}>
          {/* 🔹 Charts Section */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {/* Top Attackers Card */}
            <div
              style={{
                background: "#1e293b",
                color: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h2>🚨 Top Attackers</h2>

              <BarChart
                width={400}
                height={250}
                data={formatData(data.top_attackers)}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </div>

            {/* Attack Types Card */}
            <div
              style={{
                background: "#1e293b",
                color: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h2>📊 Attack Types</h2>

              <BarChart
                width={400}
                height={250}
                data={formatData(data.attack_types)}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </div>
          </div>
<h2 style={{ marginTop: "40px" }}>📈 Attacks Timeline</h2>

<LineChart
  width={500}
  height={300}
  data={formatData(data.timeline)}
>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="value" />
</LineChart>
          {/* ✅ STEP 12: Table Section */}
          <h2 style={{ marginTop: "40px" }}>📋 Attackers Table</h2>

          <table
            style={{
              width: "100%",
              marginTop: "10px",
              borderCollapse: "collapse",
              background: "#1e293b",
              color: "white",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <thead style={{ background: "#4CAF50", color: "white" }}>
              <tr>
                <th style={{ padding: "10px" }}>IP Address</th>
                <th style={{ padding: "10px" }}>Attack Count</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(data.top_attackers).map(([ip, count]) => (
                <tr key={ip} style={{ textAlign: "center" }}>
                  <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                    {ip}
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                    {count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;