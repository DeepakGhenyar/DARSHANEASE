import { Link } from "react-router-dom";

const Footer = () => (
  <footer style={{ background: "#070503", borderTop: "1px solid rgba(201,168,76,0.12)", marginTop: "auto" }}>
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-3 mb-5">
          <div style={{ width: 28, height: 28, border: "1px solid rgba(201,168,76,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>🕉</div>
          <span className="font-display" style={{ color: "#c9a84c", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase" }}>DarshanEase</span>
        </div>
        <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "1rem", lineHeight: 1.8, fontFamily: "'Cormorant Garamond', serif" }}>
          Your trusted companion for seamless temple darshan booking. Experience the divine without the wait.
        </p>
      </div>

      <div>
        <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.28em", textTransform: "uppercase" }}>Navigate</p>
        <ul className="space-y-3">
          {[
            { to: "/",        label: "Home" },
            { to: "/temples", label: "Temples" },
            { to: "/login",   label: "Login" },
            { to: "/register",label: "Register" },
          ].map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="nav-link" style={{ fontSize: "0.85rem", letterSpacing: "0.12em" }}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.28em", textTransform: "uppercase" }}>Contact</p>
        <div className="space-y-2" style={{ color: "rgba(168,149,126,0.7)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>
          <p>support@darshanease.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>
    </div>

    <div style={{ borderTop: "1px solid rgba(201,168,76,0.08)", padding: "18px 24px", textAlign: "center" }}>
      <p className="font-display" style={{ color: "rgba(168,149,126,0.35)", fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
        © {new Date().getFullYear()} DarshanEase — All Rights Reserved
      </p>
    </div>
  </footer>
);

export default Footer;
