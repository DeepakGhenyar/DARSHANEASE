import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm]       = useState({ email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await loginUser(form);
      login(res.data.token, res.data.user);
      const role = res.data.user.role;
      if (role === "ADMIN")     navigate("/admin/dashboard");
      else if (role === "ORGANIZER") navigate("/organizer/dashboard");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "#0d0a07" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between" style={{
        width: "42%", background: "linear-gradient(160deg, #181210 0%, #0d0a07 100%)",
        borderRight: "1px solid rgba(201,168,76,0.12)", padding: "64px 56px"
      }}>
        <Link to="/" className="flex items-center gap-3">
          <div style={{ width: 32, height: 32, border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>🕉</div>
          <span className="font-display" style={{ color: "#c9a84c", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>DarshanEase</span>
        </Link>

        <div>
          <div style={{ fontSize: "6rem", opacity: 0.08, lineHeight: 1, marginBottom: "2rem" }}>ॐ</div>
          <p className="section-kicker mb-4">Welcome Back</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.8rem", color: "#f5ede0", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            Continue your<br /><em style={{ color: "#c9a84c" }}>sacred journey</em>
          </h2>
          <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "1.05rem", lineHeight: 1.8, fontFamily: "'Cormorant Garamond', serif" }}>
            Sign in to access your bookings, donations, and upcoming darshan slots at India's holiest temples.
          </p>
        </div>

        <p className="font-display" style={{ color: "rgba(168,149,126,0.3)", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          © {new Date().getFullYear()} DarshanEase
        </p>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div style={{ width: "100%", maxWidth: 420 }}>
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <div style={{ width: 30, height: 30, border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem" }}>🕉</div>
              <span className="font-display" style={{ color: "#c9a84c", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>DarshanEase</span>
            </Link>
          </div>

          <p className="section-kicker mb-4">Account Access</p>
          <h1 className="font-elegant mb-8" style={{ color: "#f5ede0", fontSize: "2.4rem", fontWeight: 400 }}>Sign In</h1>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="form-label">Email Address</label>
              <input type="email" required className="input-field" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="mb-8">
              <label className="form-label">Password</label>
              <input type="password" required className="input-field" placeholder="Your password"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full" style={{ marginBottom: "1.5rem" }}>
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="gold-line" />

          <p style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', serif", color: "rgba(168,149,126,0.7)", fontSize: "1.05rem" }}>
            New to DarshanEase?{" "}
            <Link to="/register" style={{ color: "#c9a84c", textDecoration: "underline", textUnderlineOffset: "3px" }}>Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
