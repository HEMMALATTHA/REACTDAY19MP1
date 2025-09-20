import React from "react";
import { authService } from "../services/auth";

export default function withAuth(Component) {
  return function ProtectedComponent(props) {
    if (!authService.isAuthenticated) {
      return (
        <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
          ❌ Access Denied. Please login to continue.
        </div>
      );
    }
    return <Component {...props} />;
  };
}
