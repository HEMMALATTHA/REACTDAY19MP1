import { useState } from "react";
import { authService } from "./services/auth";
import withAuth from "./hoc/withAuth";
import Profile from "./pages/Profile";

const ProtectedProfile = withAuth(Profile);

export default function App() {
  const [loggedIn, setLoggedIn] = useState(authService.isAuthenticated);

  const handleLogin = () => {
    authService.login(() => setLoggedIn(true));
  };

  const handleLogout = () => {
    authService.logout(() => setLoggedIn(false));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Authentication HOC Demo (Vite)</h1>

      <div style={{ margin: "1rem 0" }}>
        {!loggedIn ? (
          <button onClick={handleLogin}>Login</button>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>

      {/* Protected Page */}
      <ProtectedProfile />
    </div>
  );
}
