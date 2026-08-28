import { useState } from "react";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-box">
          <h1>AI Smart Grid</h1>
          <p>Welcome back! Please login.</p>

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button onClick={() => setLoggedIn(true)}>
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>AI Smart Grid</h2>

        <button>🏠 Dashboard</button>
        <button>📊 Database</button>
        <button>👤 Users</button>
        <button>⚙️ Settings</button>

        <button onClick={() => setLoggedIn(false)}>
          🚪 Logout
        </button>
      </aside>

      <main className="content">
        <h1>Dashboard</h1>
        <p>Welcome to your AI Smart Grid dashboard.</p>

        <div className="cards">
          <div className="card">
            <h3>Database</h3>
            <p>Manage your data</p>
          </div>

          <div className="card">
            <h3>Users</h3>
            <p>Manage users</p>
          </div>

          <div className="card">
            <h3>System Status</h3>
            <p>Active</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;