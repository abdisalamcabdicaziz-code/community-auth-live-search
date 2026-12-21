import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "12px 20px", borderBottom: "1px solid #ddd" }}>
      <nav style={{ display: "flex", gap: "12px" }}>
        <Link to="/communities">Communities</Link>
        {user && <Link to="/profile">Profile</Link>}
      </nav>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        {user ? (
          <>
            <span>{user.displayName || user.email}</span>
            <button type="button" onClick={logout}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}
