import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "./firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const target = typeof from === "string"
    ? from
    : from?.pathname || "/dashboard";

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate(target.startsWith("/") && !target.startsWith("//")
        ? target : "/dashboard", { replace: true });
    } catch {
      setError("Login failed. Please check your email and password.");
    } finally {
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("If an account exists, check your email for a reset link.");
    } catch {
      setError("Unable to request password reset. Please try again.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Login to your ScholarAI account</p>

        {error && <p role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button type="button" onClick={handleForgotPassword}>
            Forgot Password?
          </button>

          <button type="submit" disabled={busy}>
            {busy ? "Logging in..." : "Login"}
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/signup" state={location.state}>
            Sign Up
          </Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}