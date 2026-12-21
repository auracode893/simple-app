import { NavLink, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  useLocation(); // makes the navbar refresh when page changes

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav>
      {!user && <NavLink to="/login">Login</NavLink>}
      {!user && <NavLink to="/register">Register</NavLink>}
      {user && user.role === "student" && <NavLink to="/dashboard">Dashboard</NavLink>}
      {user && user.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
      {user && <button onClick={logout}>Logout</button>}
    </nav>
  );
}

export default Navbar;
