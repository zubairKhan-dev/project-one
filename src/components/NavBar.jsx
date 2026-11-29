import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/navBar.css";
import { useEffect, useState } from "react";

function NavBar() {
  const [isLogin, setIsLogin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("login")) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, [location]);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3200/logout", {
        method: "POST",
        credentials: "include", // required so the cookie is sent and cleared
      });
    } catch (err) {
      console.error("Logout failed", err);
    }

    localStorage.removeItem("login");
    setIsLogin(false);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <h1 className="title">To Do App</h1>
      <ul>
        <>
          {isLogin && (
            <li className="linksContainer">
              <Link to="/" className="linkText">
                List
              </Link>

              <Link to="/add-task" className="linkText">
                Add Task
              </Link>

              <button onClick={handleLogout}>Logout</button>
            </li>
          )}
        </>
      </ul>
    </nav>
  );
}

export default NavBar;
