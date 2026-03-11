import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/"); setOpen(false); };

  const getDashLink = () => {
    if (user?.role === "ADMIN")     return "/admin/dashboard";
    if (user?.role === "ORGANIZER") return "/organizer/dashboard";
    return "/dashboard";
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{ background: "rgba(13,10,7,0.97)", borderBottom: "1px solid rgba(201,168,76,0.15)", backdropFilter: "blur(12px)" }}
      className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div style={{ width: 34, height: 34, border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "1.1rem" }}>🕉</span>
          </div>
          <div>
            <span className="font-display" style={{ color: "#c9a84c", fontSize: "1rem", fontWeight: 600, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              DarshanEase
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/"       className={`nav-link ${isActive("/")       ? "!text-gold" : ""}`}>Home</Link>
          <Link to="/temples" className={`nav-link ${isActive("/temples") ? "!text-gold" : ""}`}>Temples</Link>
          {user && <>
            <Link to={getDashLink()} className="nav-link">Dashboard</Link>
            <Link to="/donate"       className="nav-link">Donate</Link>
          </>}
        </div>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-display text-xs" style={{ color: "#c9a84c", letterSpacing: "0.15em", textTransform: "uppercase" }}>{user.name}</p>
                <p className="font-display text-xs" style={{ color: "rgba(168,149,126,0.6)", letterSpacing: "0.08em", fontSize: "0.6rem" }}>{user.role}</p>
              </div>
              <button onClick={handleLogout} className="btn-ghost" style={{ padding: "8px 18px" }}>
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <Link to="/login"    className="nav-link">Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: "10px 24px", fontSize: "0.68rem" }}>Register</Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}
          style={{ color: "#c9a84c" }}>
          <span style={{ display: "block", width: 22, height: 1, background: "currentColor", transition: "all 0.3s", transform: open ? "rotate(45deg) translateY(7px)" : "none" }} />
          <span style={{ display: "block", width: 22, height: 1, background: "currentColor", transition: "all 0.3s", opacity: open ? 0 : 1 }} />
          <span style={{ display: "block", width: 22, height: 1, background: "currentColor", transition: "all 0.3s", transform: open ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "#0d0a07", borderTop: "1px solid rgba(201,168,76,0.1)", padding: "20px 24px 28px" }}
          className="md:hidden flex flex-col gap-1">
          {[
            { to: "/",        label: "Home" },
            { to: "/temples", label: "Temples" },
            ...(user ? [{ to: getDashLink(), label: "Dashboard" }, { to: "/donate", label: "Donate" }] : []),
          ].map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className="nav-link py-3 border-b" style={{ borderColor: "rgba(201,168,76,0.08)", display: "block", fontSize: "0.78rem" }}>
              {label}
            </Link>
          ))}

          <div className="mt-4">
            {user ? (
              <>
                <p className="font-display text-xs mb-3" style={{ color: "rgba(168,149,126,0.7)", letterSpacing: "0.15em" }}>
                  {user.name} · {user.role}
                </p>
                <button onClick={handleLogout} className="btn-ghost w-full">Sign Out</button>
              </>
            ) : (
              <div className="flex gap-3 mt-2">
                <Link to="/login"    onClick={() => setOpen(false)} className="btn-ghost flex-1 text-center">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1 text-center" style={{ fontSize: "0.68rem" }}>Register</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
