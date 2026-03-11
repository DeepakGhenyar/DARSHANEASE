import { useEffect, useState } from "react";
import { getMyBookings, cancelBooking } from "../api/api";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  const fetchBookings = () => {
    getMyBookings().then((res) => setBookings(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!confirm("Cancel this booking?")) return;
    try { await cancelBooking(id); fetchBookings(); }
    catch (err) { alert(err.response?.data?.message || "Cancellation failed"); }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="spinner" />
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", padding: "60px 24px 44px" }}>
        <div className="max-w-4xl mx-auto">
          <p className="section-kicker mb-4">Your Journeys</p>
          <h1 className="display-title" style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}>My <em>Bookings</em></h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {bookings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1.5rem", opacity: 0.2 }}>🛕</div>
            <p style={{ color: "rgba(168,149,126,0.5)", fontSize: "1.2rem", marginBottom: "2rem" }}>No bookings yet.</p>
            <a href="/temples" className="btn-outline" style={{ fontSize: "0.7rem" }}>Book a Darshan</a>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="card-flat" style={{ padding: "28px 32px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <h3 className="font-elegant mb-1" style={{ color: "#f5ede0", fontSize: "1.3rem" }}>{b.temple?.name}</h3>
                    <p className="font-display mb-3" style={{ color: "rgba(168,149,126,0.45)", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                      📍 {b.temple?.location}
                    </p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: "8px 24px" }}>
                      {[
                        ["Slot",     b.slot?.poojaType || "—"],
                        ["Time",     `${b.slot?.startTime} – ${b.slot?.endTime}`],
                        ["Date",     b.slot?.date ? new Date(b.slot.date).toLocaleDateString("en-IN", { dateStyle: "long" }) : "—"],
                        ["Devotees", b.devoteesCount],
                        ["Amount",   b.totalAmount > 0 ? `₹${b.totalAmount}` : "Free"],
                        ["Booking ID", b.bookingId],
                      ].map(([lbl, val]) => (
                        <div key={lbl}>
                          <p className="font-display" style={{ color: "rgba(201,168,76,0.4)", fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 3 }}>{lbl}</p>
                          <p style={{ color: "rgba(245,237,224,0.8)", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem" }}>{val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
                    <span className={`badge-${b.status.toLowerCase()}`}>{b.status}</span>
                    {b.status === "CONFIRMED" && (
                      <button onClick={() => handleCancel(b._id)} className="btn-ghost"
                        style={{ fontSize: "0.6rem", padding: "7px 14px", borderColor: "rgba(239,68,68,0.3)", color: "#fca5a5" }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
