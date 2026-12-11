import { Navigate } from "react-router";

// session 12
export default function Protected() {
  return localStorage.getItem("user") ? (
    <div>Welcome to protected route.</div>
  ) : (
    <Navigate to="/auth" replace />
  );
}
// end of session 12
