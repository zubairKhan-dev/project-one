import { useEffect, useState } from "react";
import "../styles/addtask.css";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { getErrorMessage } from "../api";
import type { LoginPayload } from "../types";

export default function Login() {
  const [userData, setUserData] = useState<LoginPayload>({ email: "", password: "" });
  const [error, setError] = useState<string>("");
  const login = useAuthStore((s) => s.login);
  const isAuthed = useAuthStore((s) => s.isAuthed);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthed) navigate("/", { replace: true });
  }, [isAuthed, loading, navigate]);

  const handleLogin = async (): Promise<void> => {
    try {
      setError("");
      await login(userData);
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err, "Login failed"));
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <label>Email</label>
      <input
        type="email"
        placeholder="Enter user email"
        value={userData.email}
        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
      />
      <label>Password</label>
      <input
        type="password"
        placeholder="Enter user password"
        value={userData.password}
        onChange={(e) => setUserData({ ...userData, password: e.target.value })}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}