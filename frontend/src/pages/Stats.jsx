import { Navigate } from "react-router-dom";

export default function Stats({ user }) {
  if (!user) return <Navigate to="/login" replace />;

  return <h2>Stats Page (Protected)</h2>;
}