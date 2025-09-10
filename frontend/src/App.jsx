import React, { useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [page, setPage] = useState("register"); // default: register
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <nav style={{ margin: "20px" }}>
        <button onClick={() => setPage("register")}>Register</button>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
      </nav>

      {page === "register" && <Register />}
      {page === "login" && <Login onLogin={() => { setIsLoggedIn(true); setPage("dashboard"); }} />}
      {page === "dashboard" && isLoggedIn && <Dashboard />}
      {page === "dashboard" && !isLoggedIn && <p>⚠️ Please login first.</p>}
    </div>
  );
}


export default App;


