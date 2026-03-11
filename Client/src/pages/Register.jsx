import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm]       = useState({ name: "", email: "", password: "", phone: "", role: "USER" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await registerUser(form);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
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
          <div style={{ fontSize: "6rem", opacity: 0.06, lineHeight: 1, marginBottom: "2rem" }}>🛕</div>
          <p className="section-kicker mb-4">Join Us</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.8rem", color: "#f5ede0", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            Begin your<br /><em style={{ color: "#c9a84c" }}>divine journey</em>
          </h2>
          <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "1.05rem", lineHeight: 1.8, fontFamily: "'Cormorant Garamond', serif" }}>
            Join thousands of devotees who book darshan online. Register as a devotee or a temple organizer.
          </p>
        </div>
        <p className="font-display" style={{ color: "rgba(168,149,126,0.3)", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          © {new Date().getFullYear()} DarshanEase
        </p>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div style={{ width: "100%", maxWidth: 420 }}>
          <div className="lg:hidden text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <div style={{ width: 30, height: 30, border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>🕉</div>
              <span className="font-display" style={{ color: "#c9a84c", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>DarshanEase</span>
            </Link>
          </div>

          <p className="section-kicker mb-4">New Account</p>
          <h1 className="font-elegant mb-8" style={{ color: "#f5ede0", fontSize: "2.4rem", fontWeight: 400 }}>Create Account</h1>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {[
              { label: "Full Name",     key: "name",     type: "text",     placeholder: "Your full name" },
              { label: "Email Address", key: "email",    type: "email",    placeholder: "you@example.com" },
              { label: "Phone Number",  key: "phone",    type: "tel",      placeholder: "+91 98765 43210" },
              { label: "Password",      key: "password", type: "password", placeholder: "Min 6 characters" },
            ].map((f) => (
              <div key={f.key} className="mb-5">
                <label className="form-label">{f.label}</label>
                <input type={f.type} required={f.key !== "phone"} className="input-field" placeholder={f.placeholder}
                  value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              </div>
            ))}

            <div className="mb-8">
              <label className="form-label">Register As</label>
              <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="USER">Devotee</option>
                <option value="ORGANIZER">Temple Organizer</option>
              </select>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full" style={{ marginBottom: "1.5rem" }}>
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <div className="gold-line" />

          <p style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', serif", color: "rgba(168,149,126,0.7)", fontSize: "1.05rem" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#c9a84c", textDecoration: "underline", textUnderlineOffset: "3px" }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
