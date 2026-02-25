import React, { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (name.trim() !== "") {
      setUser(name);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Student Learning Outcomes Platform</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleLogin} style={styles.button}>
        Login
      </button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "100px" },
  input: { padding: "10px", width: "250px", margin: "10px" },
  button: { padding: "10px 20px", cursor: "pointer" },
};