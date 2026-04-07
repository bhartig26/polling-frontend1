import React, { useState } from "react";

const Login = ({ onLogin }) => {
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (!role) return alert("Select role");
    onLogin(role);
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "100px auto" }}>
      <h2>🔐 Login</h2>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      >
        <option value="">Select Role</option>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;