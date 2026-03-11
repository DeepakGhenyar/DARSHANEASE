import { useEffect, useState } from "react";
import { getTemples, createDonation, getMyDonations } from "../api/api";

const PRESETS = [51, 101, 251, 501, 1001];

const Donate = () => {
  const [temples, setTemples]     = useState([]);
  const [donations, setDonations] = useState([]);
  const [form, setForm]           = useState({ temple: "", amount: "", message: "" });
  const [success, setSuccess]     = useState("");
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);

  useEffect(() => {
    getTemples().then((r) => setTemples(r.data.data));
    getMyDonations().then((r) => setDonations(r.data.data));
  }, []);

  const handleDonate = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!form.temple)              return setError("Please select a temple");
    if (!form.amount || form.amount <= 0) return setError("Please enter a valid amount");
    setLoading(true);
    try {
      await createDonation(form);
      setSuccess(`Thank you for your donation of ₹${form.amount}!`);
      setForm({ temple: "", amount: "", message: "" });
      const r = await getMyDonations();
      setDonations(r.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Donation failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", padding: "60px 24px 44px" }}>
        <div className="max-w-6xl mx-auto">
          <p className="section-kicker mb-4">Sacred Giving</p>
          <h1 className="display-title" style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}>Make a <em>Donation</em></h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <div className="card-flat" style={{ padding: "40px" }}>
            <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Donate to a Temple
            </p>

            {error   && <div className="form-error">{error}</div>}
            {success && <div className="form-success">🙏 {success}</div>}

            <form onSubmit={handleDonate}>
              <div className="mb-5">
                <label className="form-label">Select Temple</label>
                <select className="input-field" value={form.temple} onChange={(e) => setForm({ ...form, temple: e.target.value })}>
                  <option value="">— Choose a Temple —</option>
                  {temples.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
                </select>
              </div>

              <div className="mb-5">
                <label className="form-label">Donation Amount (₹)</label>
                <input type="number" min="1" className="input-field" placeholder="Enter amount"
                  value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  {PRESETS.map((amt) => (
                    <button key={amt} type="button" onClick={() => setForm({ ...form, amount: amt })}
                      style={{
                        fontFamily: "'Josefin Sans', sans-serif",
                        fontSize: "0.65rem", letterSpacing: "0.1em",
                        padding: "7px 16px",
                        border: `1px solid ${form.amount == amt ? "#c9a84c" : "rgba(201,168,76,0.25)"}`,
                        background: form.amount == amt ? "rgba(201,168,76,0.15)" : "transparent",
                        color: form.amount == amt ? "#c9a84c" : "rgba(168,149,126,0.6)",
                        cursor: "pointer", transition: "all 0.2s",
                      }}>
                      ₹{amt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="form-label">Message (Optional)</label>
                <textarea rows={3} className="input-field" placeholder="Your blessings or note…" style={{ resize: "none" }}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? "Processing…" : "Donate Now"}
              </button>
            </form>
          </div>
        </div>

        {/* History */}
        <div>
          <p className="font-display mb-6" style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
            Your Donation History
          </p>
          {donations.length === 0 ? (
            <div className="card-flat" style={{ padding: "52px 32px", textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem", opacity: 0.25 }}>🪔</div>
              <p style={{ color: "rgba(168,149,126,0.45)", fontSize: "1.05rem" }}>No donations yet.</p>
            </div>
          ) : (
            <div style={{ border: "1px solid rgba(201,168,76,0.1)" }}>
              {donations.map((d, i) => (
                <div key={d._id} style={{
                  padding: "20px 24px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: i < donations.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none"
                }}>
                  <div>
                    <p className="font-elegant" style={{ color: "#f5ede0", fontSize: "1.1rem", marginBottom: 4 }}>{d.temple?.name}</p>
                    {d.message && <p style={{ color: "rgba(168,149,126,0.55)", fontStyle: "italic", fontSize: "0.92rem" }}>"{d.message}"</p>}
                    <p className="font-display" style={{ color: "rgba(168,149,126,0.35)", fontSize: "0.58rem", letterSpacing: "0.1em", marginTop: 4 }}>
                      {new Date(d.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                    </p>
                  </div>
                  <span className="font-elegant" style={{ color: "#c9a84c", fontSize: "1.4rem", flexShrink: 0, marginLeft: 16 }}>₹{d.amount}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Donate;
