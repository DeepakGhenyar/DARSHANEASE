import { useEffect, useState } from "react";
import { getOrgDashboard, getOrgTemples, getOrgSlots, getOrgBookings, createTemple, createSlot } from "../api/api";

const OrganizerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [temples, setTemples]     = useState([]);
  const [slots, setSlots]         = useState([]);
  const [bookings, setBookings]   = useState([]);
  const [tab, setTab]             = useState("overview");
  const [loading, setLoading]     = useState(true);
  const [templeForm, setTempleForm] = useState({ name:"", location:"", description:"", deity:"", openingTime:"", closingTime:"" });
  const [slotForm, setSlotForm]     = useState({ temple:"", date:"", startTime:"", endTime:"", poojaType:"General Darshan", totalCapacity:"", pricePerDevotee:0 });
  const [tMsg, setTMsg] = useState(""); const [sMsg, setSMsg] = useState("");

  const load = () => {
    Promise.all([getOrgDashboard(), getOrgTemples(), getOrgSlots(), getOrgBookings()])
      .then(([d, t, s, b]) => { setDashboard(d.data.data); setTemples(t.data.data); setSlots(s.data.data); setBookings(b.data.data); })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleAddTemple = async (e) => {
    e.preventDefault();
    try { await createTemple(templeForm); setTMsg("✓ Temple created."); setTempleForm({ name:"",location:"",description:"",deity:"",openingTime:"",closingTime:"" }); load(); }
    catch (err) { setTMsg("✗ " + (err.response?.data?.message || "Failed")); }
  };
  const handleAddSlot = async (e) => {
    e.preventDefault();
    try { await createSlot(slotForm); setSMsg("✓ Slot created."); setSlotForm({ temple:"",date:"",startTime:"",endTime:"",poojaType:"General Darshan",totalCapacity:"",pricePerDevotee:0 }); load(); }
    catch (err) { setSMsg("✗ " + (err.response?.data?.message || "Failed")); }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="spinner" />
    </div>
  );

  const TABS = ["overview","temples","slots","bookings"];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", padding: "48px 24px 0" }}>
        <div className="max-w-6xl mx-auto">
          <p className="section-kicker mb-3">Temple Management</p>
          <h1 className="display-title mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)" }}>Organizer <em>Dashboard</em></h1>
          <div style={{ display: "flex", gap: 0 }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`tab-btn ${tab === t ? "active" : ""}`} style={{ textTransform: "capitalize" }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* OVERVIEW */}
        {tab === "overview" && dashboard && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: "My Temples",     value: dashboard.temples?.length || 0, icon: "🛕" },
              { label: "Total Slots",    value: dashboard.totalSlots,           icon: "🗓" },
              { label: "Total Bookings", value: dashboard.totalBookings,        icon: "🎟" },
              { label: "Confirmed",      value: dashboard.confirmedBookings,    icon: "✓" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.75rem", opacity: 0.5 }}>{s.icon}</span>
                <span className="stat-num">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* TEMPLES */}
        {tab === "temples" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="card-flat" style={{ padding: "36px" }}>
              <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Add New Temple</p>
              {tMsg && <div className={tMsg.startsWith("✓") ? "form-success" : "form-error"}>{tMsg}</div>}
              <form onSubmit={handleAddTemple}>
                {[["Temple Name","name","e.g. Tirupati Balaji"],["Location","location","City, State"],["Deity","deity","e.g. Lord Venkateswara"],["Opening Time","openingTime","06:00 AM"],["Closing Time","closingTime","09:00 PM"]].map(([lbl,k,p]) => (
                  <div key={k} className="mb-4">
                    <label className="form-label">{lbl}</label>
                    <input className="input-field" placeholder={p} value={templeForm[k]} onChange={(e) => setTempleForm({ ...templeForm, [k]: e.target.value })} />
                  </div>
                ))}
                <div className="mb-5">
                  <label className="form-label">Description</label>
                  <textarea className="input-field" rows={3} style={{ resize: "none" }}
                    value={templeForm.description} onChange={(e) => setTempleForm({ ...templeForm, description: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary w-full">Add Temple</button>
              </form>
            </div>
            <div>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Your Temples ({temples.length})</p>
              <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
                {temples.map((t, i) => (
                  <div key={t._id} style={{ padding: "20px 24px", borderBottom: i < temples.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                    <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.1rem", marginBottom: 3 }}>{t.name}</p>
                    <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.1em" }}>📍 {t.location}</p>
                    {t.deity && <p style={{ color: "rgba(168,149,126,0.4)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.08em" }}>🙏 {t.deity}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SLOTS */}
        {tab === "slots" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="card-flat" style={{ padding: "36px" }}>
              <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Add Darshan Slot</p>
              {sMsg && <div className={sMsg.startsWith("✓") ? "form-success" : "form-error"}>{sMsg}</div>}
              <form onSubmit={handleAddSlot}>
                <div className="mb-4">
                  <label className="form-label">Temple</label>
                  <select className="input-field" value={slotForm.temple} onChange={(e) => setSlotForm({ ...slotForm, temple: e.target.value })}>
                    <option value="">— Select Temple —</option>
                    {temples.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
                  </select>
                </div>
                {[["Date","date","date",undefined],["Start Time","startTime","text","06:00 AM"],["End Time","endTime","text","07:00 AM"],
                  ["Pooja Type","poojaType","text","General Darshan"],["Total Capacity","totalCapacity","number","50"],
                  ["Price Per Devotee (₹)","pricePerDevotee","number","0 for free"]].map(([lbl,k,t,p]) => (
                  <div key={k} className="mb-4">
                    <label className="form-label">{lbl}</label>
                    <input type={t} className="input-field" placeholder={p}
                      value={slotForm[k]} onChange={(e) => setSlotForm({ ...slotForm, [k]: e.target.value })} />
                  </div>
                ))}
                <button type="submit" className="btn-primary w-full mt-2">Add Slot</button>
              </form>
            </div>
            <div>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Your Slots ({slots.length})</p>
              <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
                {slots.map((s, i) => (
                  <div key={s._id} style={{ padding: "20px 24px", borderBottom: i < slots.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                    <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.05rem", marginBottom: 4 }}>{s.poojaType}</p>
                    <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.08em" }}>🛕 {s.temple?.name}</p>
                    <p style={{ color: "rgba(168,149,126,0.45)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.08em" }}>📅 {new Date(s.date).toLocaleDateString()} · {s.startTime} – {s.endTime}</p>
                    <p style={{ fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.08em", color: s.availableSeats > 0 ? "#6ee7b7" : "#fca5a5", marginTop: 4 }}>
                      {s.availableSeats} / {s.totalCapacity} seats
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === "bookings" && (
          <>
            <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Temple Bookings ({bookings.length})</p>
            <div style={{ border: "1px solid rgba(201,168,76,0.1)", overflowX: "auto" }}>
              <table className="data-table">
                <thead><tr>{["Devotee","Temple","Slot","Devotees","Amount","Status"].map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id}>
                      <td style={{ color: "#f5ede0" }}>{b.user?.name}</td>
                      <td>{b.temple?.name}</td>
                      <td>{b.slot?.poojaType}</td>
                      <td style={{ textAlign: "center" }}>{b.devoteesCount}</td>
                      <td style={{ color: "#c9a84c" }}>₹{b.totalAmount}</td>
                      <td><span className={`badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
