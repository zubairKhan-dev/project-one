import { useEffect, useState } from "react";
import "../styles/addtask.css";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { getErrorMessage } from "../api";
import type { SignupPayload } from "../types";

export default function Signup() {
  const [userData, setUserData] = useState<SignupPayload>({ name: "",email: "", password: "" });
  const [error, setError] = useState<string>("");
  const signup = useAuthStore((s) => s.signup);
  const isAuthed = useAuthStore((s) => s.isAuthed);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthed) navigate("/", { replace: true });
  }, [isAuthed, loading, navigate]);

  const handleLogin = async (): Promise<void> => {
    try {
      setError("");
      await signup(userData);
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err, "Signup failed"));
    }
  };

  return (
    <div className="container">
      <h1>Signup</h1>
      <label>Name</label>
      <input
        type="name"
        placeholder="Enter username"
        value={userData.name}
        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
      />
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