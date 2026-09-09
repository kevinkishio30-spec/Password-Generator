import { useState } from "react";

function App() {
  const [password, setPassword] = useState("");

  function generate() {
    let chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%";
    let pass = "";

    for (let i = 0; i < 10; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }

    setPassword(pass);
  }

  return (
    <div style={styles.container}>
      <h1>Password Generator</h1>

      <input
        style={styles.input}
        value={password}
        placeholder="Your password"
        readOnly
      />

      <button style={styles.button} onClick={generate}>
        Generate Password
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial"
  },
  input: {
    padding: "10px",
    width: "250px",
    fontSize: "16px"
  },
  button: {
    padding: "10px 15px",
    marginLeft: "10px",
    background: "blue",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default App;
