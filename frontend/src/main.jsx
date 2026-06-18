import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Clock,
  Coffee,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Star,
  X
} from "lucide-react";
import "./styles.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

const fallbackBusiness = {
  name: "Bean & Bloom Cafe",
  tagline: "Fresh coffee, small-batch bakes, and a calmer table in the city.",
  description:
    "A neighborhood cafe for handcrafted coffee, bakery shelves, breakfast plates, and small celebrations.",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@beanandbloom.example",
  address: "22 Market Lane, Civil Lines, New Delhi",
  hours: "Mon-Sun: 8:00 AM - 10:30 PM",
  mapEmbedUrl: "https://www.google.com/maps?q=Connaught%20Place%20New%20Delhi&output=embed",
  heroImage:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
  stats: [
    { value: "4.8", label: "average rating" },
    { value: "35+", label: "fresh items daily" },
    { value: "15 min", label: "takeaway prep" }
  ],
  services: [],
  testimonials: [],
  gallery: []
};

function App() {
  const [business, setBusiness] = React.useState(fallbackBusiness);
  const [loading, setLoading] = React.useState(true);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    interest: "Table booking",
    message: ""
  });
  const [formState, setFormState] = React.useState({ status: "idle", message: "" });

  React.useEffect(() => {
    fetch(`${API_URL}/business`)
      .then((response) => {
        if (!response.ok) throw new Error("Business profile unavailable");
        return response.json();
      })
      .then((data) => setBusiness(data))
      .catch(() => setBusiness(fallbackBusiness))
      .finally(() => setLoading(false));
  }, []);

  const navItems = ["Menu", "Story", "Gallery", "Visit"];

  async function submitInquiry(event) {
    event.preventDefault();
    setFormState({ status: "loading", message: "Sending inquiry..." });

    try {
      const response = await fetch(`${API_URL}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Unable to send inquiry");

      setForm({ name: "", phone: "", email: "", interest: "Table booking", message: "" });
      setFormState({ status: "success", message: data.message });
    } catch (error) {
      setFormState({ status: "error", message: error.message });
    }
  }

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" aria-label={`${business.name} home`}>
          <span className="brand-mark">
            <Coffee size={20} />
          </span>
          <span>{business.name}</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a className="nav-call" href={`tel:${business.phone}`}>
            <Phone size={16} />
            Call
          </a>
        </nav>
        <button
          className="icon-button"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section id="home" className="hero">
        <img src={business.heroImage} alt="Warm cafe interior" className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow">Neighborhood cafe & bakery</span>
          <h1>{business.name}</h1>
          <p>{business.tagline}</p>
          <div className="hero-actions">
            <a href="#menu" className="primary-button">
              View menu
              <ArrowRight size={18} />
            </a>
            <a
              href={`https://wa.me/${business.whatsapp}`}
              className="secondary-button"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Business highlights">
        {business.stats?.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section id="menu" className="section menu-section">
        <div className="section-heading">
          <span className="eyebrow">Customer favorites</span>
          <h2>Simple choices that make ordering faster</h2>
          <p>Clear menu highlights help new visitors decide quickly and reduce repeated phone questions.</p>
        </div>
        <div className="service-grid">
          {business.services?.map((service) => (
            <article className="service-card" key={service.title}>
              <span>{service.tag}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <strong>{service.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className="section story-section">
        <div className="story-copy">
          <span className="eyebrow">Built for trust</span>
          <h2>A website that answers customer questions before they call</h2>
          <p>{business.description}</p>
          <div className="info-list">
            <div>
              <Clock size={20} />
              <span>{business.hours}</span>
            </div>
            <div>
              <MapPin size={20} />
              <span>{business.address}</span>
            </div>
            <div>
              <Phone size={20} />
              <span>{business.phone}</span>
            </div>
          </div>
        </div>
        <div className="review-panel">
          <Star size={22} fill="currentColor" />
          <h3>Why this helps the owner</h3>
          <p>
            Customers can find timings, location, menu items, and order options in one place. The inquiry form creates
            real leads for catering, celebrations, and bookings.
          </p>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="section-heading">
          <span className="eyebrow">First impression</span>
          <h2>Photos make the business feel real before a customer visits</h2>
        </div>
        <div className="gallery-grid">
          {business.gallery?.map((image) => (
            <img key={image.url} src={image.url} alt={image.alt} />
          ))}
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="section-heading">
          <span className="eyebrow">Social proof</span>
          <h2>Reviews turn casual visitors into confident customers</h2>
        </div>
        <div className="testimonial-grid">
          {business.testimonials?.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <p>"{testimonial.quote}"</p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="visit" className="section contact-section">
        <div className="contact-copy">
          <span className="eyebrow">Contact & location</span>
          <h2>Make it effortless to visit, call, or ask for a quote</h2>
          <p>
            This section is designed for mobile users who need quick directions, a phone button, or a simple inquiry
            form.
          </p>
          <div className="contact-actions">
            <a href={`tel:${business.phone}`} className="primary-button">
              <Phone size={18} />
              Call now
            </a>
            <a
              href={`https://wa.me/${business.whatsapp}`}
              className="secondary-button light"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Message
            </a>
          </div>
          <iframe title={`${business.name} map`} src={business.mapEmbedUrl} loading="lazy" />
        </div>
        <form className="contact-form" onSubmit={submitInquiry}>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
              minLength="2"
              placeholder="Your name"
            />
          </label>
          <label>
            Phone
            <input
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              required
              placeholder="+91..."
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="Optional"
            />
          </label>
          <label>
            Interest
            <select
              value={form.interest}
              onChange={(event) => setForm({ ...form, interest: event.target.value })}
            >
              <option>Table booking</option>
              <option>Catering order</option>
              <option>Custom cake</option>
              <option>General question</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              required
              minLength="8"
              placeholder="Tell us what you need"
            />
          </label>
          <button className="primary-button full" disabled={formState.status === "loading"} type="submit">
            <Send size={18} />
            {formState.status === "loading" ? "Sending..." : "Send inquiry"}
          </button>
          {formState.message && <p className={`form-note ${formState.status}`}>{formState.message}</p>}
        </form>
      </section>

      <footer>
        <strong>{business.name}</strong>
        <span>{loading ? "Loading live business profile..." : "Professional website demo ready for client pitch."}</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
