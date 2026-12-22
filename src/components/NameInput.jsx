
import { useState } from "react";

function NameInput() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }
  function handleClear() {
  setName("");
  setEmail("");
}

  return (
    <div>
      <h2>User Input</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleNameChange}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={handleEmailChange}
      />
      <button onClick={handleClear}>
        Clear
      </button>

      <h3>Hello, {name}!</h3>
      <p>Your email: {email}</p>
    </div>
  );
}

export default NameInput;
