
import { useState } from "react";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (name === "" || email === "" || password === "") {
      alert("Fill all fields");
    } else {
      alert("Registration successful!");
    }
  }
  function handleReset() {
  setName("");
  setEmail("");
  setPassword("");
}

  return (
    <div>
      <h2>Registration Form</h2>

      <form className="register-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">
          Register
        </button>
      </form>
      <button type="button" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default RegistrationForm;
