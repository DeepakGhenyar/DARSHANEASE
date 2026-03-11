import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTemple, getSlots, createBooking } from "../api/api";
import { useAuth } from "../context/AuthContext";

const TempleDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [temple, setTemple]             = useState(null);
  const [slots, setSlots]               = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [devoteesCount, setDevoteesCount] = useState(1);
  const [loading, setLoading]           = useState(true);
  const [booking, setBooking]           = useState(false);
  const [success, setSuccess]           = useState("");
  const [error, setError]               = useState("");

  useEffect(() => {
    Promise.all([getTemple(id), getSlots(id)])
      .then(([tRes, sRes]) => { setTemple(tRes.data.data); setSlots(sRes.data.data); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async () => {
    if (!user)         return navigate("/login");
    if (!selectedSlot) return setError("Please select a darshan slot");
    setError(""); setBooking(true);
    try {
      await createBooking({ temple: id, slot: selectedSlot._id, devoteesCount });
      setSuccess(`Booking confirmed for ${selectedSlot.poojaType} — ${devoteesCount} devotee(s).`);
      setSelectedSlot(null);
      const sRes = await getSlots(id);
      setSlots(sRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally { setBooking(false); }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="spinner" />
    </div>
  );

  if (!temple) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem" }}>Temple not found.</p>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: "42vh", minHeight: 280, overflow: "hidden" }}>
        {temple.images?.length > 0 ? (
          <img src={temple.images[0]} alt={temple.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.45)" }} />
        ) : (
          <div style={{ height: "100%", background: "linear-gradient(135deg, #181210, #0d0a07)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "6rem", opacity: 0.15 }}>🛕</div>
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0d0a07 0%, rgba(13,10,7,0.5) 60%, transparent 100%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 48px" }} className="max-w-6xl mx-auto">
          <p className="section-kicker mb-2">Temple</p>
          <h1 className="display-title" style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}>{temple.name}</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Temple Info */}
          <div className="lg:col-span-1">
            <div className="card-flat" style={{ padding: "32px" }}>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
                Temple Details
              </p>
              <div className="space-y-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <div>
                  <p className="font-display" style={{ color: "rgba(201,168,76,0.5)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Location</p>
                  <p style={{ color: "#f5ede0", fontSize: "1.05rem" }}>📍 {temple.location}</p>
                </div>
                {temple.deity && <div>
                  <p className="font-display" style={{ color: "rgba(201,168,76,0.5)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Deity</p>
                  <p style={{ color: "#f5ede0", fontSize: "1.05rem" }}>🙏 {temple.deity}</p>
                </div>}
                {temple.openingTime && <div>
                  <p className="font-display" style={{ color: "rgba(201,168,76,0.5)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Hours</p>
                  <p style={{ color: "#f5ede0", fontSize: "1.05rem" }}>🕐 {temple.openingTime} – {temple.closingTime}</p>
                </div>}
              </div>
              {temple.description && (
                <>
                  <div className="gold-line" style={{ margin: "1.5rem 0" }} />
                  <p style={{ color: "rgba(168,149,126,0.75)", fontSize: "1rem", lineHeight: 1.8 }}>{temple.description}</p>
                </>
              )}
            </div>
          </div>

          {/* Slots */}
          <div className="lg:col-span-2">
            <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Available Darshan Slots
            </p>

            {slots.length === 0 ? (
              <div className="card-flat" style={{ padding: "52px 32px", textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem", opacity: 0.3 }}>🗓️</div>
                <p style={{ color: "rgba(168,149,126,0.5)", fontSize: "1.1rem" }}>No slots available currently.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {slots.map((slot) => {
                  const isSelected  = selectedSlot?._id === slot._id;
                  const isFull      = slot.availableSeats === 0;
                  return (
                    <div key={slot._id} onClick={() => !isFull && setSelectedSlot(slot)}
                      style={{
                        padding: "22px 24px",
                        background: isSelected ? "rgba(201,168,76,0.08)" : "#181210",
                        border: `1px solid ${isSelected ? "rgba(201,168,76,0.5)" : isFull ? "rgba(255,255,255,0.05)" : "rgba(201,168,76,0.12)"}`,
                        cursor: isFull ? "not-allowed" : "pointer",
                        opacity: isFull ? 0.5 : 1,
                        transition: "all 0.25s ease",
                      }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                        <h3 className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.15rem" }}>{slot.poojaType}</h3>
                        {isSelected && <span style={{ color: "#c9a84c", fontSize: "0.9rem" }}>✓</span>}
                      </div>
                      <p style={{ color: "rgba(168,149,126,0.6)", fontSize: "0.88rem", fontFamily: "'Josefin Sans', sans-serif", letterSpacing: "0.06em" }}>
                        {new Date(slot.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                      </p>
                      <p style={{ color: "rgba(168,149,126,0.6)", fontSize: "0.88rem", fontFamily: "'Josefin Sans', sans-serif", letterSpacing: "0.06em" }}>
                        {slot.startTime} – {slot.endTime}
                      </p>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.8rem", alignItems: "center" }}>
                        <span style={{ fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase",
                          color: isFull ? "#fca5a5" : "#6ee7b7" }}>
                          {isFull ? "Fully Booked" : `${slot.availableSeats} seats left`}
                        </span>
                        {slot.pricePerDevotee > 0 && (
                          <span className="font-elegant" style={{ color: "#c9a84c", fontSize: "1.1rem" }}>₹{slot.pricePerDevotee}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Booking Panel */}
            {selectedSlot && (
              <div style={{ background: "#181210", border: "1px solid rgba(201,168,76,0.3)", padding: "32px" }}>
                <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
                  Confirm Booking
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {[
                    ["Temple", temple.name],
                    ["Slot", selectedSlot.poojaType],
                    ["Time", `${selectedSlot.startTime} – ${selectedSlot.endTime}`],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <p className="font-display" style={{ color: "rgba(201,168,76,0.45)", fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 3 }}>{label}</p>
                      <p style={{ color: "#f5ede0", fontSize: "1rem" }}>{val}</p>
                    </div>
                  ))}
                </div>
                <div className="mb-5">
                  <label className="form-label">Number of Devotees</label>
                  <input type="number" min={1} max={selectedSlot.availableSeats}
                    value={devoteesCount} onChange={(e) => setDevoteesCount(Number(e.target.value))}
                    className="input-field" style={{ maxWidth: 140 }} />
                </div>
                {selectedSlot.pricePerDevotee > 0 && (
                  <p className="font-elegant mb-5" style={{ color: "#c9a84c", fontSize: "1.5rem" }}>
                    Total: ₹{selectedSlot.pricePerDevotee * devoteesCount}
                  </p>
                )}
                {error   && <div className="form-error mb-4">{error}</div>}
                {success && <div className="form-success mb-4">{success}</div>}
                <div className="flex gap-3">
                  <button onClick={handleBook} disabled={booking} className="btn-primary flex-1">
                    {booking ? "Booking…" : "Confirm Booking"}
                  </button>
                  <button onClick={() => setSelectedSlot(null)} className="btn-ghost">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
