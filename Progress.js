import React from "react";

export default function Progress({ subject, progress }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h4>{subject}</h4>
      <div style={styles.bar}>
        <div style={{ ...styles.fill, width: `${progress}%` }}>
          {progress}%
        </div>
      </div>
    </div>
  );
}

const styles = {
  bar: {
    background: "#ddd",
    height: "25px",
    borderRadius: "10px",
    overflow: "hidden",
  },
  fill: {
    background: "#4caf50",
    height: "100%",
    color: "white",
    textAlign: "center",
  },
};