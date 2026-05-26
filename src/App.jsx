import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";
import Auth from "./components/Auth";
import OrderPage from "./components/OrderPage";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/AdminDashboard";
import "./App.css";

const services = [
  { icon: "💈", title: "Classic Cut", desc: "An'anaviy soch olish uslubi" },
  { icon: "✂️", title: "Modern Style", desc: "Zamonaviy soch turmaklash" },
  { icon: "🧔", title: "Beard Trim", desc: "Soqol olish va parvarish" },
  { icon: "💆", title: "Hair Wash", desc: "Bosh massaji bilan yuvish" },
  { icon: "🎨", title: "Coloring", desc: "Sochni bo'yash xizmati" },
  { icon: "👑", title: "Royal Package", desc: "To'liq premium xizmatlar" },
];

const gallery = [
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=400&h=400&fit=crop",
  "https://avatars.mds.yandex.net/get-altay/754546/2a0000018861dd97631f712be4afe55f9642/L_height",
  "https://cp.platina.uz/media/CACHE/images/photo_2025-03-28_12-15-21.740066b471f8.webp",
  "https://odam.uz/upload/media/entries/2020-07/05/2615-entry-5-1593948269.jpg",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop",
];

function Navbar() {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div
          className="nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="logo-icon">💈</span>
          <span className="logo-text">
            TILLO<span className="gold">BARBER</span>
          </span>
        </div>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("services")}>Xizmatlar</button>
          <button onClick={() => scrollTo("about")}>Biz haqimizda</button>
          <button onClick={() => scrollTo("gallery")}>Galereya</button>
          <button onClick={() => scrollTo("contact")}>Bog'lanish</button>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

function Hero({ onOpenAuth, onOpenOrder }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Premium Barbershop</span>
        <h1 className="hero-title">
          O'z <span className="gold">Stiling</span>ni
          <br />
          Yangi Darajaga Ko'tar
        </h1>
        <p className="hero-subtitle">
          TilloBarber — har bir mijozga individual yondashuv, eng yuqori sifat
          va zamonaviy dizayn.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={onOpenOrder}>
            Buyurtma berish
          </button>
          <button className="btn-secondary" onClick={onOpenAuth}>
            Hisob yaratish
          </button>
        </div>
      </div>
    </section>
  );
}

function Services({ onOpenOrder }) {
  return (
    <section id="services" className="section services">
      <div className="container">
        <span className="section-badge">Xizmatlar</span>
        <h2 className="section-title">
          Premium <span className="gold">Xizmatlar</span>
        </h2>
        <p className="section-desc">
          Har bir xizmat turi eng yuqori standartlar asosida bajariladi
        </p>
        <div className="services-grid">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <button className="btn-primary services-cta" onClick={onOpenOrder}>
          Buyurtma berish →
        </button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img src="/imgs/oyatsartaorsh.png" alt="TilloBarber salon" />
            <div className="about-exp">
              <span className="exp-number">10+</span>
              <span className="exp-text">
                Yillik
                <br />
                Tajriba
              </span>
            </div>
          </div>
          <div className="about-content">
            <span className="section-badge">Biz haqimizda</span>
            <h2 className="section-title">
              Nega Aynan <span className="gold">TilloBarber</span>?
            </h2>
            <p>
              TilloBarber — bu shunchaki sartaroshxona emas. Bu yerda har bir
              mijoz o'zining eng yaxshi ko'rinishini topadi. Bizning tajribali
              ustalarimiz zamonaviy trendlar va klassik uslublarni mukammal
              uyg'unlashtiradi.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <div>
                  <h4>Professional Ustalar</h4>
                  <p>10 yillik tajribaga ega sertifikatlangan barberlar</p>
                </div>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <div>
                  <h4>Premium Mahsulotlar</h4>
                  <p>Faqat eng sifatli brendlar va materiallar</p>
                </div>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <div>
                  <h4>Qulay Atmosfera</h4>
                  <p>Zamonaviy dizayn va dam olish muhiti</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <span className="section-badge">Galereya</span>
        <h2 className="section-title">
          Ishlarimizdan <span className="gold">Namunalar</span>
        </h2>
        <p className="section-desc">Eng so'nggi ishlarimiz bilan tanishing</p>
        <div className="gallery-grid">
          {gallery.map((img, i) => (
            <div
              key={i}
              className="gallery-item"
              onClick={() => setSelected(img)}
            >
              <img src={img} alt={`Gallery ${i + 1}`} loading="lazy" />
              <div className="gallery-overlay">
                <span>Kattalashtirish</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              ×
            </button>
            <img src={selected} alt="Full view" />
          </div>
        </div>
      )}
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-badge">Bog'lanish</span>
            <h2 className="section-title">
              Biz bilan <span className="gold">Bog'laning</span>
            </h2>
            <div className="info-items">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <h4>Manzil</h4>
                  <p>Asaka</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <h4>Telefon</h4>
                  <a href="+998 94 706 85 70">+998 94 706 85 70</a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🕐</span>
                <div>
                  <h4>Ish vaqti</h4>
                  <p>Har kuni: 08:00 — 22:00</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <h4>Telegram</h4>
                  
                  <a href="https://t.me/t1llo_barberr">Telegram bosin</a>
                </div>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="form-success">
                ✅ Xabaringiz qabul qilindi! Tez orada bog'lanamiz.
              </div>
            )}
            <div className="form-row">
              <input
                type="text"
                placeholder="Ismingiz"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="tel"
                placeholder="Telefon raqamingiz"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              required
            >
              <option value="">Xizmat turini tanlang</option>
              {services.map((s, i) => (
                <option key={i} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Qo'shimcha ma'lumot..."
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn-primary">
              Yuborish
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer({ onOpenAuth, onOpenOrder, onOpenDashboard }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo-icon">💈</span>
            <span className="logo-text">
              TILLO<span className="gold">BARBER</span>
            </span>
            <p>Premium barbershop — sizning eng yaxshi ko'rinishingiz uchun.</p>
          </div>
          <div className="footer-links">
            <h4>Xizmatlar</h4>
            <ul>
              {services.map((s, i) => (
                <li key={i}>{s.title}</li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Tezkor havolalar</h4>
            <ul>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Xizmatlar
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("gallery")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Galereya
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Bog'lanish
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-social">
            <h4>Mening hisobim</h4>
            <div className="footer-account-links">
              <button className="footer-btn" onClick={onOpenOrder}>
                Buyurtma berish
              </button>
              <button className="footer-btn" onClick={onOpenDashboard}>
                Mening buyurtmalarim
              </button>
              <button className="footer-btn" onClick={onOpenAuth}>
                Kirish / Ro'yxatdan o'tish
              </button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 TilloBarber. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
}

function TopBar({ onOpenAuth, onOpenDashboard, onOpenOrder, onOpenAdmin }) {
  const { user } = useAuth();

  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <span className="top-bar-phone">📞 +998 90 123 45 67</span>
        <div className="top-bar-actions">
          <button
            className="top-bar-btn admin-top-btn"
            onClick={onOpenAdmin}
            title="Admin panel"
          >
            Admin
          </button>
          {user ? (
            <>
              <button className="top-bar-btn" onClick={onOpenDashboard}>
                👤 {user.name}
              </button>
              <button
                className="top-bar-btn order-top-btn"
                onClick={onOpenOrder}
              >
                Buyurtma berish
              </button>
            </>
          ) : (
            <>
              <button className="top-bar-btn" onClick={onOpenAuth}>
                Kirish
              </button>
              <button
                className="top-bar-btn order-top-btn"
                onClick={onOpenAuth}
              >
                Ro'yxatdan o'tish
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function MainApp() {
  const { user } = useAuth();
  const [page, setPage] = useState("home");
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const requireAuth = (action) => {
    if (!user) {
      setShowAuth(true);
      return false;
    }
    return true;
  };

  if (page === "order") return <OrderPage onBack={() => setPage("home")} />;
  if (page === "dashboard") return <Dashboard onBack={() => setPage("home")} />;
  if (page === "admin")
    return <AdminDashboard onBack={() => setPage("home")} />;

  return (
    <>
      <TopBar
        onOpenAuth={() => setShowAuth(true)}
        onOpenDashboard={() => {
          if (requireAuth()) setPage("dashboard");
        }}
        onOpenOrder={() => {
          if (requireAuth()) setPage("order");
        }}
        onOpenAdmin={() => setPage("admin")}
      />
      <Navbar />
      <Hero
        onOpenAuth={() => setShowAuth(true)}
        onOpenOrder={() => {
          if (requireAuth()) setPage("order");
        }}
      />
      <Services
        onOpenOrder={() => {
          if (requireAuth()) setPage("order");
        }}
      />
      <About />
      <Gallery />
      <Contact />
      <Footer
        onOpenAuth={() => setShowAuth(true)}
        onOpenOrder={() => {
          if (requireAuth()) setPage("order");
        }}
        onOpenDashboard={() => {
          if (requireAuth()) setPage("dashboard");
        }}
      />
      {showAuth && <Auth onClose={() => setShowAuth(false)} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <MainApp />
      </OrderProvider>
    </AuthProvider>
  );
}

export default App;
