import { Link,  useNavigate } from "react-router-dom";
import "../styles/navBar.css";
import { useAuthStore } from "../store/authStore";

function NavBar() {

  const isAuthed = useAuthStore((s) => s.isAuthed);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <h1 className="title">To Do App</h1>
      <ul>
        <>
          {isAuthed && (
            <li className="linksContainer">
              <Link to="/" className="linkText">
                List
              </Link>

              <Link to="/add-task" className="linkText">
                Add Task
              </Link>

              <button onClick={handleLogout} style={{color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>Logout</button>
            </li>
          )}
        </>
      </ul>
    </nav>
  );
}

export default NavBar;
