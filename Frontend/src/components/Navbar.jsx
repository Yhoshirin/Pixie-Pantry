import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [avatar, setAvatar] = useState("pixie1"); // por defecto
  const [menuOpen, setMenuOpen] = useState(false);



  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const userData = sessionStorage.getItem("user");

    setIsLoggedIn(!!token);

    if (userData) {
      const parsed = JSON.parse(userData);
      if (parsed.avatar) setAvatar(parsed.avatar);
      setIsAdmin(parsed.isAdmin === 1);
    }
  }, []);


  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("activePantryId");
    setIsLoggedIn(false);
    navigate("/");
  };


  //useEffect para tomar el avatar 
  useEffect(() => {
    const updateAvatar = () => {
      const user = sessionStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        if (parsed.avatar) setAvatar(parsed.avatar);
      }
    };

    updateAvatar();

    window.addEventListener("userUpdated", updateAvatar);
    return () => window.removeEventListener("userUpdated", updateAvatar);
  }, []);



  return (
    <nav className="navbar">
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <div className="navbar-logo">
        <Link to="/">Pixie Pantry</Link>
        <Link to="/pixie">
          <img
            src="/pixie-logo-M.png"
            alt="Pixie logo"
            className="logo-img pixie-logo"
          />
        </Link>
      </div>

      <ul className={`navbar-links ${menuOpen ? "show" : ""}`}>
        <li>
          <Link to="/recipes">All Recipes</Link>
        </li>

        {(!isLoggedIn || !isAdmin) && <li><Link to="/about">About</Link></li>}


        {isLoggedIn ? (
          isAdmin ? (
            <>
              <li>
                <Link to="/admin/new-recipe">Add New Recipe</Link>
              </li>
              <li>
                <Link to="/admin/reports">Reports Control</Link>
              </li>
              <li>
                <Link to="/admin/users">Users Control</Link>
              </li>
              <li>
                <button onClick={handleLogout} className="logout-btn">
                  Log out
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/mypantries">My Pantries</Link>
              </li>
              <li className="user-box">
                <Link to="/profile" className="profile-link-with-avatar">
                  <img
                    src={`/profile/${avatar}.png`}
                    alt="Mini avatar"
                    className="mini-avatar"
                  />
                  <span className="profile-label">My Profile</span>
                </Link>
                <button onClick={handleLogout} className="logout-btn">
                  Log out
                </button>
              </li>
            </>
          )
        ) : (
          <li>
            <Link to="/login">Log in</Link>
          </li>
        )}
      </ul>

    </nav>
  );
}
