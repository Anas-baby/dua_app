import React, { useState } from "react";

export default function App() {
  const [mode, setMode] = useState(null);

  const shortDua = [
    "📖 صفحة 1 - دعاء الختم مختصر ...",
    "📖 صفحة 2 ...",
    "📖 صفحة 3 ...",
    "📖 صفحة 4 ..."
  ];

  const longDua = [
    "📖 صفحة 1 - دعاء الختم كامل ...",
    "📖 صفحة 2 ...",
    "📖 صفحة 3 ...",
    // أكمل باقي الصفحات لغاية 16
  ];

  if (!mode) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>📖 دعاء الختم 📖</h1>
        <button onClick={() => setMode("short")}>دعاء الختم مختصر</button>
        <button onClick={() => setMode("long")} style={{ marginLeft: "10px" }}>
          دعاء الختم كامل
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", direction: "rtl" }}>
      <button onClick={() => setMode(null)}>⬅ رجوع للقائمة</button>
      {(mode === "short" ? shortDua : longDua).map((page, index) => (
        <div key={index} style={{ margin: "20px 0" }}>
          <h2>صفحة {index + 1}</h2>
          <p style={{ fontSize: "18px", lineHeight: "28px" }}>{page}</p>
        </div>
      ))}
    </div>
  );
}