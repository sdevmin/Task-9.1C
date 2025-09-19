import React, { useEffect, useState } from "react";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail]   = useState("");
  const [password, setPwd]  = useState("");
  const [err, setErr]       = useState("");
  const [user, setUser]     = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u || null));
    return () => unsub();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (e) {
      setErr("Invalid email or password.");
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    // stay on /login after sign out; the form below will be ready to use
  }

  return (
    <div className="container">
      <h2>Login</h2>

      {user && (
        <div style={{ 
          background: "#fff5f5",
          border: "1px solid #fca5a5",
          borderRadius: 8,
          padding: 12,
          marginBottom: 16
        }}>
          <div style={{ marginBottom: 8 }}>
            You are currently signed in as <b>{user.email}</b>.
          </div>
          <button className="btn" type="button" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input className="input" type="email" placeholder="Email"
               value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Password"
               value={password} onChange={(e) => setPwd(e.target.value)} required />
        {err && <div className="error">{err}</div>}
        <button className="btn" type="submit">Login</button>
      </form>

      <p style={{ marginTop: 12 }}>
        No account? <Link className="link" to="/register">Create one</Link>
      </p>
    </div>
  );
}
