import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTemples } from "../api/api";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [temples, setTemples] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    getTemples().then((res) => setTemples(res.data.data.slice(0, 3)));
  }, []);

  const getDashLink = () => {
    if (user?.role === "ADMIN")     return "/admin/dashboard";
    if (user?.role === "ORGANIZER") return "/organizer/dashboard";
    return "/dashboard";
  };

  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 70%), #0d0a07",
        }}
      >
        {/* Vertical gold lines decoration */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          {[15, 30, 70, 85].map((pos) => (
            <div key={pos} style={{
              position: "absolute", top: 0, bottom: 0, left: `${pos}%`,
              width: 1, background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.08), transparent)"
            }} />
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-6 py-28 relative z-10 w-full">
          <div className="max-w-3xl">
            <p className="fade-up section-kicker mb-6">Sacred Journey Begins Here</p>

            <h1 className="fade-up d1 display-title mb-6" style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>
              Book Your<br /><em>Divine</em> Darshan
            </h1>

            <div className="gold-line fade-up d2" style={{ maxWidth: 120 }} />

            <p className="fade-up d3" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.25rem",
              color: "rgba(168,149,126,0.9)",
              marginBottom: "3rem",
              maxWidth: 520,
              lineHeight: 1.8,
            }}>
              Skip the queues. Embrace the divine. Book darshan slots at India's most revered temples in minutes.
            </p>

            <div className="fade-up d4 flex flex-wrap gap-4">
              <Link to="/temples" className="btn-primary">Explore Temples</Link>
              {user ? (
                <Link to={getDashLink()} className="btn-outline">My Dashboard</Link>
              ) : (
                <Link to="/register" className="btn-outline">Get Started</Link>
              )}
            </div>
          </div>

          {/* Corner Om */}
          <div style={{
            position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)",
            fontSize: "12rem", opacity: 0.04, userSelect: "none",
            fontFamily: "serif", color: "#c9a84c", lineHeight: 1,
          }} className="hidden md:block">
            ॐ
          </div>
        </div>

        {/* Bottom border */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)" }} />
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24" style={{ background: "#0d0a07" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-kicker mb-3">Why Choose Us</p>
            <h2 className="display-title" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>The DarshanEase <em>Difference</em></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "rgba(201,168,76,0.1)" }}>
            {[
              { icon: "🗓️", title: "Instant Booking",   desc: "Reserve your darshan slot in under two minutes. No paperwork, no lines, no waiting." },
              { icon: "🔐", title: "Secure & Trusted",   desc: "JWT-secured accounts, encrypted data, and safe payment handling you can rely on." },
              { icon: "📡", title: "Live Availability",  desc: "Real-time slot updates so you always see what's open before you plan your visit." },
            ].map((f, i) => (
              <div key={f.title} className="fade-up" style={{ animationDelay: `${i * 0.1}s`, background: "#0d0a07", padding: "52px 40px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>{f.icon}</div>
                <h3 className="font-display mb-4" style={{ color: "#c9a84c", fontSize: "0.85rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  {f.title}
                </h3>
                <div style={{ height: 1, width: 40, background: "rgba(201,168,76,0.3)", marginBottom: "1rem" }} />
                <p style={{ color: "rgba(168,149,126,0.8)", fontSize: "1.05rem", lineHeight: 1.75, fontFamily: "'Cormorant Garamond', serif" }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TEMPLES ── */}
      {temples.length > 0 && (
        <section className="py-24" style={{ background: "#0a0805" }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
              <div>
                <p className="section-kicker mb-3">Featured</p>
                <h2 className="display-title" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>Sacred <em>Temples</em></h2>
              </div>
              <Link to="/temples" className="btn-ghost">View All →</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {temples.map((temple, i) => (
                <div key={temple._id} className="card fade-up" style={{ animationDelay: `${i * 0.12}s`, overflow: "hidden" }}>
                  {temple.images?.length > 0 ? (
                    <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                      <img src={temple.images[0]} alt={temple.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.75)" }}
                        onError={(e) => { e.target.parentElement.innerHTML = '<div style="height:180px;background:linear-gradient(135deg,#181210,#241a11);display:flex;align-items:center;justify-content:center;font-size:3.5rem">🛕</div>'; }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,10,7,0.8), transparent)" }} />
                    </div>
                  ) : (
                    <div style={{ height: 180, background: "linear-gradient(135deg, #181210, #241a11)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3.5rem" }}>🛕</div>
                  )}
                  <div style={{ padding: "24px 28px" }}>
                    <h3 className="font-elegant mb-2" style={{ color: "#f5ede0", fontSize: "1.3rem" }}>{temple.name}</h3>
                    <p className="font-display mb-1" style={{ color: "rgba(168,149,126,0.65)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                      📍 {temple.location}
                    </p>
                    <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "0.95rem", marginTop: "0.75rem", marginBottom: "1.5rem", lineHeight: 1.7, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                      {temple.description}
                    </p>
                    <Link to={`/temples/${temple._id}`} className="btn-outline w-full text-center" style={{ fontSize: "0.65rem", padding: "10px 20px" }}>
                      View Slots
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      {!user && (
        <section className="py-28 text-center relative overflow-hidden" style={{ background: "#070503" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.06), transparent)" }} />
          <div className="relative z-10 max-w-2xl mx-auto px-6">
            <div style={{ fontSize: "3rem", marginBottom: "1.5rem", opacity: 0.4 }}>ॐ</div>
            <p className="section-kicker mb-5">Begin Your Journey</p>
            <h2 className="display-title mb-6" style={{ fontSize: "clamp(1.8rem,4vw,3.5rem)" }}>
              Join Thousands of <em>Devotees</em>
            </h2>
            <p style={{ color: "rgba(168,149,126,0.7)", fontSize: "1.15rem", marginBottom: "2.5rem", fontFamily: "'Cormorant Garamond', serif" }}>
              Register today and book your darshan at India's most sacred temples — no queues, just devotion.
            </p>
            <Link to="/register" className="btn-primary" style={{ fontSize: "0.78rem" }}>Create Free Account</Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
