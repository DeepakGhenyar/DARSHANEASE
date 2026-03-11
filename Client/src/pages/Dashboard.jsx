import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyBookings, getMyDonations } from "../api/api";

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings]   = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    Promise.all([getMyBookings(), getMyDonations()])
      .then(([bRes, dRes]) => { setBookings(bRes.data.data); setDonations(dRes.data.data); })
      .finally(() => setLoading(false));
  }, []);

  const confirmed    = bookings.filter((b) => b.status === "CONFIRMED");
  const cancelled    = bookings.filter((b) => b.status === "CANCELLED");
  const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="spinner" />
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", padding: "56px 24px 44px" }}>
        <div className="max-w-6xl mx-auto">
          <p className="section-kicker mb-3">Welcome back</p>
          <h1 className="display-title" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", marginBottom: "0.5rem" }}>
            {user?.name}
          </h1>
          <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            {user?.email}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { label: "Total Bookings",  value: bookings.length, icon: "🎟" },
            { label: "Confirmed",       value: confirmed.length, icon: "✓" },
            { label: "Cancelled",       value: cancelled.length, icon: "✗" },
            { label: "Total Donated",   value: `₹${totalDonated}`, icon: "🪔" },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.75rem", opacity: 0.6 }}>{s.icon}</span>
              <span className="stat-num">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          {[
            { to: "/temples",      icon: "🛕", title: "Browse Temples",    desc: "Find and book darshan slots" },
            { to: "/my-bookings",  icon: "🎟", title: "My Bookings",       desc: "View or cancel bookings" },
            { to: "/donate",       icon: "🪔", title: "Make a Donation",   desc: "Contribute to sacred temples" },
          ].map((a) => (
            <Link key={a.to} to={a.to} className="card" style={{ padding: "32px 28px", display: "block", textDecoration: "none" }}>
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "1rem", opacity: 0.65 }}>{a.icon}</span>
              <h3 className="font-display mb-2" style={{ color: "#c9a84c", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                {a.title}
              </h3>
              <p style={{ color: "rgba(168,149,126,0.6)", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem" }}>
                {a.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Recent Bookings */}
        <div className="mb-14">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <p className="font-display" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Recent Bookings
            </p>
            {bookings.length > 5 && (
              <Link to="/my-bookings" className="btn-ghost" style={{ padding: "6px 16px", fontSize: "0.6rem" }}>
                View All ({bookings.length}) →
              </Link>
            )}
          </div>

          {bookings.length === 0 ? (
            <div className="card-flat" style={{ padding: "52px 32px", textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem", opacity: 0.25 }}>🛕</div>
              <p style={{ color: "rgba(168,149,126,0.5)", fontSize: "1.1rem", marginBottom: "1.5rem" }}>No bookings yet.</p>
              <Link to="/temples" className="btn-outline" style={{ fontSize: "0.68rem" }}>Book a Darshan</Link>
            </div>
          ) : (
            <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
              {bookings.slice(0, 5).map((b, i) => (
                <div key={b._id} style={{
                  padding: "20px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: i < Math.min(bookings.length, 5) - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  flexWrap: "wrap", gap: "12px"
                }}>
                  <div>
                    <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.1rem", marginBottom: 4 }}>{b.temple?.name}</p>
                    <p style={{ color: "rgba(168,149,126,0.55)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.1em" }}>
                      {b.slot?.poojaType} · {b.slot?.startTime} – {b.slot?.endTime}
                    </p>
                    <p style={{ color: "rgba(168,149,126,0.4)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.08em", marginTop: 3 }}>
                      {b.slot?.date ? new Date(b.slot.date).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "—"} · {b.devoteesCount} devotee{b.devoteesCount > 1 ? "s" : ""}
                    </p>
                  </div>
                  <span className={`badge-${b.status.toLowerCase()}`}>{b.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Donations */}
        {donations.length > 0 && (
          <div>
            <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Recent Donations
            </p>
            <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
              {donations.slice(0, 3).map((d, i) => (
                <div key={d._id} style={{
                  padding: "20px 24px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: i < Math.min(donations.length, 3) - 1 ? "1px solid rgba(255,255,255,0.04)" : "none"
                }}>
                  <div>
                    <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.1rem", marginBottom: 4 }}>{d.temple?.name}</p>
                    {d.message && <p style={{ color: "rgba(168,149,126,0.55)", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", fontStyle: "italic" }}>"{d.message}"</p>}
                    <p style={{ color: "rgba(168,149,126,0.35)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.08em", marginTop: 3 }}>
                      {new Date(d.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                    </p>
                  </div>
                  <span className="font-elegant" style={{ color: "#c9a84c", fontSize: "1.4rem" }}>₹{d.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
