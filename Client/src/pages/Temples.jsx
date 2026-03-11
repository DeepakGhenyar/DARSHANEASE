import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTemples } from "../api/api";

const Temples = () => {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState("");

  useEffect(() => {
    getTemples().then((res) => setTemples(res.data.data)).finally(() => setLoading(false));
  }, []);

  const filtered = temples.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a07" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.12)", padding: "72px 24px 52px" }}>
        <div className="max-w-6xl mx-auto">
          <p className="section-kicker mb-4">Explore</p>
          <h1 className="display-title mb-6" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>
            Sacred <em>Temples</em>
          </h1>
          <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "1.15rem", marginBottom: "2.5rem", fontFamily: "'Cormorant Garamond', serif", maxWidth: 500 }}>
            Discover and book darshan at India's most revered temples.
          </p>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: 500 }}>
            <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", color: "rgba(201,168,76,0.5)", fontSize: "0.9rem" }}>⌕</span>
            <input
              type="text"
              className="input-field"
              placeholder="Search by name or location…"
              style={{ paddingLeft: 42 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div className="spinner" />
            <p className="font-display mt-6" style={{ color: "rgba(201,168,76,0.5)", fontSize: "0.68rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Loading temples…
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem", opacity: 0.3 }}>🛕</div>
            <p style={{ color: "rgba(168,149,126,0.5)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>
              No temples found for "{search}"
            </p>
          </div>
        ) : (
          <>
            <p className="font-display mb-10" style={{ color: "rgba(168,149,126,0.4)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              {filtered.length} temple{filtered.length !== 1 ? "s" : ""} found
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((temple, i) => (
                <div key={temple._id} className="card fade-up" style={{ animationDelay: `${(i % 6) * 0.07}s`, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  {temple.images?.length > 0 ? (
                    <div style={{ height: 190, overflow: "hidden", position: "relative", flexShrink: 0 }}>
                      <img src={temple.images[0]} alt={temple.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7)" }}
                        onError={(e) => { e.target.parentElement.innerHTML = '<div style="height:190px;background:linear-gradient(135deg,#181210,#241a11);display:flex;align-items:center;justify-content:center;font-size:3.5rem">🛕</div>'; }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,10,7,0.7), transparent 60%)" }} />
                      {temple.deity && (
                        <div style={{ position: "absolute", bottom: 12, left: 20 }}>
                          <p className="font-display" style={{ color: "#c9a84c", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                            {temple.deity}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ height: 190, background: "linear-gradient(135deg, #181210, #241a11)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: "3.5rem", opacity: 0.5 }}>🛕</span>
                    </div>
                  )}

                  <div style={{ padding: "24px 28px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                    <h3 className="font-elegant mb-2" style={{ color: "#f5ede0", fontSize: "1.3rem" }}>{temple.name}</h3>
                    <p className="font-display mb-1" style={{ color: "rgba(168,149,126,0.55)", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                      📍 {temple.location}
                    </p>
                    {temple.openingTime && (
                      <p className="font-display mb-3" style={{ color: "rgba(168,149,126,0.4)", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                        {temple.openingTime} – {temple.closingTime}
                      </p>
                    )}
                    <p style={{ color: "rgba(168,149,126,0.65)", fontSize: "0.95rem", lineHeight: 1.7, flex: 1, marginBottom: "1.5rem", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                      {temple.description}
                    </p>
                    <Link to={`/temples/${temple._id}`} className="btn-outline w-full text-center" style={{ fontSize: "0.65rem", padding: "10px" }}>
                      View Darshan Slots
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Temples;
