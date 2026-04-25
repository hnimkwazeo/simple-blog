import { Link, Outlet, useNavigate } from "react-router-dom";

import "../styles.css";

export default function AppLayout({ user, setUser }) {
  const navigate = useNavigate();

  function logout() {
    setUser(null);
    navigate("/");
  }

  return (
    <div className="app-container">
      <div className="content-box">
        <nav>
          <Link to="/">Home</Link> | <Link to="/posts">Posts</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          {user && <Link to="/stats">Stats</Link>} |{" "}
          {user && <Link to="/add">Add Post</Link>} |{" "}
          {!user && <Link to="/login">Login</Link>}
          {user && <span onClick={logout}> Logout</span>}
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
