import { useEffect, useState } from "react";
import {
  getAdminDashboard, getAllUsers, getAdminOrganizers, createOrganizer,
  updateUserRole, toggleUserStatus, deleteUser,
  getAnalytics, getAdminTemples, getAdminBookings,
  createTemple, updateTemple, deleteTemple,
  addTempleImage, removeTempleImage,
} from "../api/api";

const TABS = ["Overview", "Users", "Organizers", "Temples", "Bookings", "Analytics"];

const AdminDashboard = () => {
  const [tab, setTab]               = useState("Overview");
  const [dashboard, setDashboard]   = useState(null);
  const [users, setUsers]           = useState([]);
  const [organizers, setOrganizers] = useState([]);
  const [temples, setTemples]       = useState([]);
  const [bookings, setBookings]     = useState([]);
  const [analytics, setAnalytics]   = useState(null);
  const [loading, setLoading]       = useState(true);
  const [orgForm, setOrgForm]       = useState({ name: "", email: "", password: "", phone: "" });
  const [orgMsg, setOrgMsg]         = useState("");
  const [templeForm, setTempleForm] = useState({ name: "", location: "", description: "", deity: "", openingTime: "", closingTime: "", images: "" });
  const [templeMsg, setTempleMsg]   = useState("");
  const [editingTemple, setEditingTemple] = useState(null);
  const [imageUrl, setImageUrl]     = useState("");
  const [imageTarget, setImageTarget] = useState(null);
  const [imageMsg, setImageMsg]     = useState("");

  const loadAll = async () => {
    try {
      const [d, u, o, t, b, a] = await Promise.all([
        getAdminDashboard(), getAllUsers(), getAdminOrganizers(),
        getAdminTemples(), getAdminBookings(), getAnalytics(),
      ]);
      setDashboard(d.data.data); setUsers(u.data.data);
      setOrganizers(o.data.data); setTemples(t.data.data);
      setBookings(b.data.data); setAnalytics(a.data.data);
    } finally { setLoading(false); }
  };
  useEffect(() => { loadAll(); }, []);

  const handleCreateOrganizer = async (e) => {
    e.preventDefault(); setOrgMsg("");
    try { await createOrganizer(orgForm); setOrgMsg("✓ Organizer created."); setOrgForm({ name: "", email: "", password: "", phone: "" }); loadAll(); }
    catch (err) { setOrgMsg("✗ " + (err.response?.data?.message || "Failed")); }
  };
  const handleRoleChange = async (id, role) => { await updateUserRole(id, role); loadAll(); };
  const handleToggle     = async (id) => { await toggleUserStatus(id); loadAll(); };
  const handleDeleteUser = async (id) => { if (!confirm("Delete user permanently?")) return; await deleteUser(id); loadAll(); };
  const handleTempleSubmit = async (e) => {
    e.preventDefault(); setTempleMsg("");
    try {
      const payload = { ...templeForm, images: templeForm.images ? templeForm.images.split(",").map(s => s.trim()).filter(Boolean) : [] };
      if (editingTemple) { await updateTemple(editingTemple._id, payload); setTempleMsg("✓ Temple updated."); setEditingTemple(null); }
      else { await createTemple(payload); setTempleMsg("✓ Temple created."); }
      setTempleForm({ name: "", location: "", description: "", deity: "", openingTime: "", closingTime: "", images: "" });
      loadAll();
    } catch (err) { setTempleMsg("✗ " + (err.response?.data?.message || "Failed")); }
  };
  const handleEditTemple = (t) => {
    setEditingTemple(t);
    setTempleForm({ name: t.name, location: t.location, description: t.description || "", deity: t.deity || "", openingTime: t.openingTime || "", closingTime: t.closingTime || "", images: t.images?.join(", ") || "" });
    setTempleMsg(""); setTab("Temples"); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleDeleteTemple  = async (id) => { if (!confirm("Deactivate temple?")) return; await deleteTemple(id); loadAll(); };
  const handleAddImage      = async () => {
    if (!imageUrl || !imageTarget) return; setImageMsg("");
    try { await addTempleImage(imageTarget, imageUrl); setImageMsg("✓ Image added."); setImageUrl(""); loadAll(); }
    catch { setImageMsg("✗ Failed"); }
  };
  const handleRemoveImage = async (tid, url) => { if (!confirm("Remove image?")) return; await removeTempleImage(tid, url); loadAll(); };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0d0a07", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="spinner" />
    </div>
  );

  const S = ({ label, value, icon }) => (
    <div className="stat-card">
      <span style={{ fontSize: "1.4rem", marginBottom: "0.75rem", display: "block", opacity: 0.5 }}>{icon}</span>
      <span className="stat-num">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );

  const Field = ({ label, field, type = "text", placeholder, colSpan = 1 }) => (
    <div style={{ gridColumn: `span ${colSpan}` }}>
      <label className="form-label">{label}</label>
      <input type={type} className="input-field" placeholder={placeholder}
        value={templeForm[field]} onChange={(e) => setTempleForm({ ...templeForm, [field]: e.target.value })} />
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", padding: "48px 24px 0" }}>
        <div className="max-w-7xl mx-auto">
          <p className="section-kicker mb-3">Platform Control</p>
          <h1 className="display-title mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)" }}>Admin <em>Dashboard</em></h1>
          <div style={{ display: "flex", gap: 0, overflowX: "auto" }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`tab-btn ${tab === t ? "active" : ""}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* OVERVIEW */}
        {tab === "Overview" && dashboard && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
              <S label="Devotees"   value={dashboard.totalUsers}           icon="👥" />
              <S label="Organizers" value={dashboard.totalOrganizers}      icon="🏛" />
              <S label="Temples"    value={dashboard.totalTemples}         icon="🛕" />
              <S label="Bookings"   value={dashboard.totalBookings}        icon="🎟" />
              <S label="Donations"  value={`₹${dashboard.totalDonationAmount}`} icon="🪔" />
            </div>
            <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Recent Bookings</p>
            <div style={{ border: "1px solid rgba(201,168,76,0.1)", overflowX: "auto" }}>
              <table className="data-table">
                <thead><tr>{["Devotee","Email","Temple","Date","Status"].map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {dashboard.recentBookings.map((b) => (
                    <tr key={b._id}>
                      <td style={{ color: "#f5ede0" }}>{b.user?.name}</td>
                      <td style={{ color: "rgba(168,149,126,0.6)", fontSize: "0.85rem" }}>{b.user?.email}</td>
                      <td>{b.temple?.name}</td>
                      <td style={{ color: "rgba(168,149,126,0.6)", fontSize: "0.85rem" }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                      <td><span className={`badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* USERS */}
        {tab === "Users" && (
          <>
            <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>All Users ({users.length})</p>
            <div style={{ border: "1px solid rgba(201,168,76,0.1)", overflowX: "auto" }}>
              <table className="data-table">
                <thead><tr>{["Name","Email","Phone","Role","Status","Actions"].map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td style={{ color: "#f5ede0" }}>{u.name}</td>
                      <td style={{ color: "rgba(168,149,126,0.6)", fontSize: "0.85rem" }}>{u.email}</td>
                      <td style={{ color: "rgba(168,149,126,0.5)", fontSize: "0.85rem" }}>{u.phone || "—"}</td>
                      <td>
                        <select value={u.role} onChange={(e) => handleRoleChange(u._id, e.target.value)}
                          style={{ background: "#181210", border: "1px solid rgba(201,168,76,0.2)", color: "#c9a84c", padding: "4px 8px", fontSize: "0.7rem", fontFamily: "'Josefin Sans', sans-serif", cursor: "pointer" }}>
                          <option>USER</option><option>ORGANIZER</option><option>ADMIN</option>
                        </select>
                      </td>
                      <td><span className={u.isActive ? "badge-confirmed" : "badge-cancelled"}>{u.isActive ? "Active" : "Inactive"}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button onClick={() => handleToggle(u._id)} className="btn-ghost" style={{ padding: "4px 12px", fontSize: "0.6rem" }}>
                            {u.isActive ? "Suspend" : "Activate"}
                          </button>
                          <button onClick={() => handleDeleteUser(u._id)} className="btn-ghost"
                            style={{ padding: "4px 12px", fontSize: "0.6rem", color: "#fca5a5", borderColor: "rgba(239,68,68,0.3)" }}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ORGANIZERS */}
        {tab === "Organizers" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="card-flat" style={{ padding: "36px" }}>
              <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Add New Organizer</p>
              {orgMsg && <div className={orgMsg.startsWith("✓") ? "form-success" : "form-error"}>{orgMsg}</div>}
              <form onSubmit={handleCreateOrganizer}>
                {[["Full Name","name","text","Name"],["Email","email","email","Email"],["Password","password","password","Min 6 chars"],["Phone","phone","tel","Phone"]].map(([lbl,k,t,p]) => (
                  <div key={k} className="mb-4"><label className="form-label">{lbl}</label>
                    <input type={t} className="input-field" placeholder={p} required={k!=="phone"}
                      value={orgForm[k]} onChange={(e) => setOrgForm({ ...orgForm, [k]: e.target.value })} />
                  </div>
                ))}
                <button type="submit" className="btn-primary w-full mt-2">Create Organizer</button>
              </form>
            </div>
            <div>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Current Organizers ({organizers.length})</p>
              <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
                {organizers.length === 0 ? (
                  <div style={{ padding: "40px", textAlign: "center", color: "rgba(168,149,126,0.4)" }}>No organizers yet.</div>
                ) : organizers.map((o, i) => (
                  <div key={o._id} style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center",
                    borderBottom: i < organizers.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                    <div>
                      <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.05rem" }}>{o.name}</p>
                      <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.08em" }}>{o.email}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                      <span className={o.isActive ? "badge-confirmed" : "badge-cancelled"}>{o.isActive ? "Active" : "Inactive"}</span>
                      <button onClick={() => handleToggle(o._id)} className="btn-ghost" style={{ padding: "4px 12px", fontSize: "0.6rem" }}>
                        {o.isActive ? "Suspend" : "Activate"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TEMPLES */}
        {tab === "Temples" && (
          <div className="space-y-10">
            <div className="card-flat" style={{ padding: "36px" }}>
              <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
                {editingTemple ? `Editing: ${editingTemple.name}` : "Add New Temple"}
              </p>
              {templeMsg && <div className={templeMsg.startsWith("✓") ? "form-success" : "form-error"}>{templeMsg}</div>}
              <form onSubmit={handleTempleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 24px" }}>
                <Field label="Temple Name"   field="name"        placeholder="e.g. Tirupati Balaji" />
                <Field label="Location"      field="location"    placeholder="City, State" />
                <Field label="Deity"         field="deity"       placeholder="e.g. Lord Venkateswara" />
                <Field label="Opening Time"  field="openingTime" placeholder="06:00 AM" />
                <Field label="Closing Time"  field="closingTime" placeholder="09:00 PM" />
                <div style={{ gridColumn: "span 2" }}>
                  <label className="form-label">Description</label>
                  <textarea className="input-field" rows={2} style={{ resize: "none" }}
                    value={templeForm.description} onChange={(e) => setTempleForm({ ...templeForm, description: e.target.value })} />
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label className="form-label">Image URLs (comma-separated)</label>
                  <input className="input-field" placeholder="https://img1.jpg, https://img2.jpg"
                    value={templeForm.images} onChange={(e) => setTempleForm({ ...templeForm, images: e.target.value })} />
                </div>
                <div style={{ gridColumn: "span 2", display: "flex", gap: 12 }}>
                  <button type="submit" className="btn-primary">{editingTemple ? "Update Temple" : "Create Temple"}</button>
                  {editingTemple && (
                    <button type="button" className="btn-ghost" onClick={() => { setEditingTemple(null); setTempleForm({ name:"",location:"",description:"",deity:"",openingTime:"",closingTime:"",images:"" }); setTempleMsg(""); }}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="card-flat" style={{ padding: "32px" }}>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Add Image to Existing Temple</p>
              {imageMsg && <div className={imageMsg.startsWith("✓") ? "form-success" : "form-error"}>{imageMsg}</div>}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <select className="input-field" style={{ maxWidth: 260 }} value={imageTarget || ""} onChange={(e) => setImageTarget(e.target.value)}>
                  <option value="">— Select Temple —</option>
                  {temples.filter(t => t.isActive).map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
                </select>
                <input className="input-field" style={{ flex: 1, minWidth: 200 }} placeholder="Paste image URL…"
                  value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                <button onClick={handleAddImage} className="btn-outline" style={{ fontSize: "0.65rem", whiteSpace: "nowrap" }}>Add Image</button>
              </div>
            </div>

            <div>
              <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>All Temples ({temples.length})</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {temples.map((t) => (
                  <div key={t._id} className="card-flat" style={{ overflow: "hidden", opacity: t.isActive ? 1 : 0.5 }}>
                    {t.images?.length > 0 ? (
                      <div style={{ height: 140, overflow: "hidden", position: "relative" }}>
                        <img src={t.images[0]} alt={t.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.65)" }}
                          onError={(e) => { e.target.style.display = "none"; }} />
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,10,7,0.6), transparent)" }} />
                      </div>
                    ) : (
                      <div style={{ height: 140, background: "linear-gradient(135deg, #181210, #241a11)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", opacity: 0.3 }}>🛕</div>
                    )}
                    <div style={{ padding: "20px 24px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                        <div>
                          <h3 className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.1rem" }}>{t.name}</h3>
                          <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Josefin Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.1em" }}>📍 {t.location}</p>
                        </div>
                        <span className={t.isActive ? "badge-confirmed" : "badge-cancelled"}>{t.isActive ? "Active" : "Inactive"}</span>
                      </div>
                      {t.images?.length > 0 && (
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                          {t.images.map((img, idx) => (
                            <div key={idx} style={{ position: "relative" }} className="group">
                              <img src={img} alt="" style={{ width: 40, height: 40, objectFit: "cover", border: "1px solid rgba(201,168,76,0.15)" }}
                                onError={(e) => { e.target.style.display = "none"; }} />
                              <button onClick={() => handleRemoveImage(t._id, img)}
                                style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, background: "#c0431a", color: "#fff", border: "none", borderRadius: "50%", fontSize: "0.55rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => handleEditTemple(t)} className="btn-ghost" style={{ padding: "5px 14px", fontSize: "0.6rem" }}>Edit</button>
                        <button onClick={() => handleDeleteTemple(t._id)} className="btn-ghost" style={{ padding: "5px 14px", fontSize: "0.6rem", color: "#fca5a5", borderColor: "rgba(239,68,68,0.3)" }}>Deactivate</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === "Bookings" && (
          <>
            <p className="font-display mb-5" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>All Bookings ({bookings.length})</p>
            <div style={{ border: "1px solid rgba(201,168,76,0.1)", overflowX: "auto" }}>
              <table className="data-table">
                <thead><tr>{["Booking ID","Devotee","Temple","Slot","Devotees","Amount","Status","Date"].map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id}>
                      <td style={{ color: "rgba(168,149,126,0.4)", fontSize: "0.8rem" }}>{b.bookingId}</td>
                      <td style={{ color: "#f5ede0" }}>{b.user?.name}</td>
                      <td>{b.temple?.name}</td>
                      <td style={{ fontSize: "0.85rem" }}>{b.slot?.poojaType}</td>
                      <td style={{ textAlign: "center" }}>{b.devoteesCount}</td>
                      <td style={{ color: "#c9a84c" }}>₹{b.totalAmount}</td>
                      <td><span className={`badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                      <td style={{ color: "rgba(168,149,126,0.4)", fontSize: "0.8rem" }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ANALYTICS */}
        {tab === "Analytics" && analytics && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {analytics.bookingsByStatus.map((s) => (
                <div key={s._id} className="stat-card">
                  <span className="stat-num">{s.count}</span>
                  <span className={`badge-${s._id.toLowerCase()}`} style={{ display: "inline-block", marginTop: 8 }}>{s._id}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Bookings by Temple", data: analytics.bookingsByTemple, val: (x) => x.count, fmt: (x) => x.count, color: "#c9a84c" },
                { title: "Donations by Temple", data: analytics.donationsByTemple, val: (x) => x.total, fmt: (x) => `₹${x.total}`, color: "#e8c96a" },
              ].map(({ title, data, val, fmt, color }) => (
                <div key={title} className="card-flat" style={{ padding: "32px" }}>
                  <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>{title}</p>
                  {data.length === 0 ? <p style={{ color: "rgba(168,149,126,0.4)" }}>No data yet.</p> : data.map((item) => {
                    const max = Math.max(...data.map(x => val(x)));
                    const pct = max > 0 ? (val(item) / max) * 100 : 0;
                    return (
                      <div key={item._id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                        <span style={{ color: "rgba(168,149,126,0.7)", fontSize: "0.9rem", minWidth: 130, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {item.templeName}
                        </span>
                        <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 2 }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 2, transition: "width 0.5s ease" }} />
                        </div>
                        <span className="font-display" style={{ color, fontSize: "0.7rem", minWidth: 48, textAlign: "right" }}>{fmt(item)}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {/* Monthly chart */}
            <div className="card-flat" style={{ padding: "32px" }}>
              <p className="font-display mb-8" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Monthly Bookings</p>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 150 }}>
                {analytics.monthlyBookings.length === 0 ? (
                  <p style={{ color: "rgba(168,149,126,0.4)" }}>No data yet.</p>
                ) : [...analytics.monthlyBookings].reverse().map((m) => {
                  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
                  const max    = Math.max(...analytics.monthlyBookings.map(x => x.count));
                  const h      = max > 0 ? (m.count / max) * 100 : 0;
                  return (
                    <div key={`${m._id.year}-${m._id.month}`} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <span className="font-display" style={{ color: "#c9a84c", fontSize: "0.6rem" }}>{m.count}</span>
                      <div style={{ width: "100%", background: "rgba(201,168,76,0.6)", borderTop: "1px solid #c9a84c", height: `${Math.max(h, 4)}%`, transition: "height 0.5s ease" }} />
                      <span className="font-display" style={{ color: "rgba(168,149,126,0.4)", fontSize: "0.58rem" }}>{months[m._id.month - 1]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
