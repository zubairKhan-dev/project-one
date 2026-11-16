import { useEffect, useState } from "react";
import "../styles/addtask.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [userData, setUserData] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("login")) {
      navigate("/");
    }
  }, []);

  const handleLogin = async () => {
    console.log(userData, "userData");
    const response = await fetch("http://localhost:3200/login", {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(userData),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const result = await response.json();
    console.log(result);
    if (result.success) {
      document.cookie = "token=" + result.token;
      localStorage.setItem("login", userData.email);
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <label>Email</label>
      <textarea
        name="email"
        placeholder="Enter user email"
        onChange={(e) => {
          setUserData({
            ...userData,
            email: e.target.value,
          });
        }}
      />
      <label>Password</label>
      <textarea
        name="password"
        placeholder="Enter user password"
        onChange={(e) => {
          setUserData({
            ...userData,
            password: e.target.value,
          });
        }}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
