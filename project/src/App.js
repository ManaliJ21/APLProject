import React, { useState, useEffect } from "react";

const lightTheme = {
  "--bg-color": "#ffffff",
  "--text-color": "#222222",
};

const darkTheme = {
  "--bg-color": "#222222",
  "--text-color": "#ffffff",
};

function applyTheme(theme) {
  for (const key in theme) {
    document.documentElement.style.setProperty(key, theme[key]);
  }
}

export default function ThemeToggle() {
  // Load initial theme from localStorage or default to false (light)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("isDarkTheme");
    return saved === "true" ? true : false;
  });

  useEffect(() => {
    applyTheme(isDark ? darkTheme : lightTheme);
    localStorage.setItem("isDarkTheme", isDark);
  }, [isDark]);

  return (
    <div
      style={{
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        transition: "all 0.3s ease",
      }}
    >
      <h1>Theme Toggle Demo</h1>
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          fontSize: "16px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: isDark ? "#555" : "#ddd",
          color: isDark ? "#eee" : "#111",
          transition: "all 0.3s ease",
        }}
      >
        Switch to {isDark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
