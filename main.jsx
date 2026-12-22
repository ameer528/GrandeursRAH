import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, ArrowRight, Menu, X, ChevronDown, ChevronLeft, ChevronRight,
  Instagram, Facebook, Phone, Mail, MapPin, Clock3, Sparkles, BedDouble,
  Utensils, Waves, CalendarDays, Send, CheckCircle2
} from "lucide-react";
import "./styles.css";

const PHONE = "2348083001012";
const PHONE_DISPLAY = "+234 808 300 1012";
const WA_BASE = `https://wa.me/${PHONE}`;

const photos = {
  hero: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=88",
  lobby: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85",
  suite: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
  pool: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
  dining: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
  detail: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
  exterior: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", checkin: "", checkout: "", guests: "2", request: "" });
  const [activePhoto, setActivePhoto] = useState(null);

  const openBooking = () => { setSent(false); setBookingOpen(true); setMenuOpen(false); };
  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submitBooking = (e) => {
    e.preventDefault();
    const message = [
      "Hello Grandeur Resorts & Hotels, I would like to make an enquiry.",
      `Name: ${form.name}`, `Phone: ${form.phone}`, `Check-in: ${form.checkin || "To be discussed"}`,
      `Check-out: ${form.checkout || "To be discussed"}`, `Guests: ${form.guests}`,
      `Request: ${form.request || "Please share available options and rates."}`
    ].join("\n");
    window.open(`${WA_BASE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const nav = [
    ["Our Story", "#story"], ["Experiences", "#experiences"], ["Gallery", "#gallery"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <div className="topline">
        <span>HOSPITALITY, CONSIDERED.</span>
        <a href={`tel:+${PHONE}`}><Phone size={12}/> {PHONE_DISPLAY}</a>
      </div>
      <header className="header">
        <a href="#home" className="brand" aria-label="Grandeur Resorts and Hotels home">
          <img src="/assets/grandeur-logo.jpg" alt="Grandeur Resorts & Hotels" />
        </a>
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <button className="nav-book" onClick={openBooking}>Make an enquiry <ArrowUpRight size={15}/></button>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" style={{backgroundImage: `url(${photos.hero})`}} />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow"><span/> THE GRANDEUR EXPERIENCE <span/></div>
            <h1>Arrive as you are.<br/><em>Leave renewed.</em></h1>
            <p>Thoughtful hospitality. Distinctive spaces. Moments worth returning to.</p>
            <div className="hero-actions">
              <button className="gold-button" onClick={openBooking}>Enquire about a stay <ArrowUpRight size={17}/></button>
              <a className="text-link" href="#story">Discover Grandeur <ArrowRight size={16}/></a>
            </div>
          </div>
          <div className="hero-index"><span>01</span><i/> A MORE CONSIDERED STAY</div>
          <a href="#story" className="scroll-cue"><span>SCROLL TO EXPLORE</span><div/></a>
        </section>

        <section className="intro section-pad" id="story">
          <div className="section-kicker">01 / A SENSE OF PLACE</div>
          <div className="intro-grid">
            <div>
              <p className="overline">WELCOME TO GRANDEUR</p>
              <h2>Hospitality is more<br/>than a <em>place to stay.</em></h2>
            </div>
            <div className="intro-copy">
              <p>It is the feeling of being expected. The ease of a thoughtful welcome. The quiet details that turn time away into something memorable.</p>
              <p>Grandeur Resorts & Hotels is presented here through a simple belief: every guest deserves an experience shaped around comfort, care and a sense of occasion.</p>
              <a className="underlined-link" href="#contact">Get in touch <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <div className="intro-photo-wrap">
            <img src={photos.exterior} alt="Elegant hotel architecture surrounded by greenery" />
            <div className="photo-note"><span>THE ART OF A WARM WELCOME</span><b>GRANDEUR</b></div>
          </div>
        </section>

        <section className="experience section-pad" id="experiences">
          <div className="experience-heading">
            <div><div className="section-kicker">02 / THE EXPERIENCE</div><h2>Space to unwind.<br/><em>Room to feel more.</em></h2></div>
            <p>From considered interiors to the moments shared around the table, discover the elements that make a stay feel special.</p>
          </div>
          <div className="experience-grid">
            <article className="experience-card card-large">
              <img src={photos.suite} alt="A serene contemporary hotel suite" />
              <div className="card-overlay"><span>01 — REST & RESET</span><h3>Comfort, with<br/>character.</h3></div>
            </article>
            <article className="experience-card card-tall">
              <img src={photos.pool} alt="Resort swimming pool" />
              <div className="card-overlay"><span>02 — SLOW MOMENTS</span><h3>Make room<br/>for pause.</h3></div>
            </article>
            <article className="experience-card card-wide">
              <img src={photos.dining} alt="Fine dining table setting" />
              <div className="card-overlay"><span>03 — GATHER & CONNECT</span><h3>Good taste. Good company.</h3></div>
            </article>
          </div>
          <div className="experience-foot"><span>THE DETAILS MAKE THE DIFFERENCE</span><button className="round-arrow" onClick={openBooking} aria-label="Enquire about an experience"><ArrowUpRight/></button></div>
        </section>

        <section className="statement">
          <div className="statement-bg" style={{backgroundImage: `url(${photos.detail})`}}/>
          <div className="statement-content">
            <Sparkles size={20} strokeWidth={1.2}/>
            <p>“The best stays are not simply remembered.<br/><em>They are felt long after you leave.”</em></p>
            <span>THE GRANDEUR APPROACH</span>
          </div>
        </section>

        <section className="gallery section-pad" id="gallery">
          <div className="gallery-head">
            <div><div className="section-kicker">03 / A CLOSER LOOK</div><h2>Spaces that speak<br/><em>for themselves.</em></h2></div>
            <p>A visual introduction to the atmosphere and details that inspire the Grandeur experience.</p>
          </div>
          <div className="gallery-grid">
            {[photos.lobby, photos.pool, photos.dining, photos.detail].map((src, i) => (
              <button className={`gallery-item gallery-${i+1}`} key={src} onClick={() => setActivePhoto(src)} aria-label={`Open gallery image ${i+1}`}>
                <img src={src} alt={["Hotel interior","Resort pool","Dining experience","Interior details"][i]}/>
                <span>0{i+1} <ArrowUpRight size={16}/></span>
              </button>
            ))}
          </div>
        </section>

        <section className="enquiry-band">
          <div className="enquiry-copy"><div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Make time for<br/><em>something special.</em></h2></div>
          <div className="enquiry-action"><p>Speak with our team about your plans, availability and the right experience for your visit.</p><button className="gold-button" onClick={openBooking}>Start an enquiry <ArrowUpRight size={17}/></button></div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/assets/grandeur-logo.jpg" alt="Grandeur Resorts & Hotels"/>
            <p>A considered approach to hospitality, comfort and memorable experiences.</p>
          </div>
          <div className="footer-col"><span>EXPLORE</span><a href="#story">Our story</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><button onClick={openBooking}>Reservations & enquiries</button></div>
          <div className="footer-col"><span>CONTACT</span><a href={`tel:+${PHONE}`}><Phone size={14}/> {PHONE_DISPLAY}</a><p><MapPin size={14}/> Lagos, Nigeria</p><small>Property addresses and additional contact channels are to be confirmed.</small></div>
          <div className="footer-col"><span>CONNECT</span><a href={WA_BASE} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14}/></a><a href="#contact">Social channels to be confirmed</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} GRANDEUR RESORTS & HOTELS. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENTION.</span></div>
      </footer>

      {bookingOpen && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setBookingOpen(false)}>
        <div className="booking-modal">
          <button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close"><X/></button>
          {!sent ? <>
            <div className="section-kicker">LET'S PLAN YOUR VISIT</div>
            <h2>Make an <em>enquiry.</em></h2>
            <p className="modal-intro">Share a few details and our team can help with availability and the next steps.</p>
            <form onSubmit={submitBooking}>
              <label>Full name<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label>
              <label>Phone number<input required name="phone" value={form.phone} onChange={update} placeholder="+234..." /></label>
              <div className="form-row">
                <label>Check-in<input type="date" name="checkin" value={form.checkin} onChange={update}/></label>
                <label>Check-out<input type="date" name="checkout" value={form.checkout} onChange={update}/></label>
              </div>
              <label>Number of guests<select name="guests" value={form.guests} onChange={update}><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label>
              <label>How can we help?<textarea name="request" rows="3" value={form.request} onChange={update} placeholder="Tell us what you have in mind..."/></label>
              <button className="gold-button form-submit" type="submit">Continue to WhatsApp <ArrowUpRight size={16}/></button>
              <small className="form-note">This form prepares an enquiry message; it does not confirm a reservation or payment.</small>
            </form>
          </> : <div className="success-state"><CheckCircle2 size={42}/><h2>Enquiry prepared.</h2><p>WhatsApp should open with your details. Send the message there to contact Grandeur's team.</p><button className="gold-button" onClick={() => setBookingOpen(false)}>Done <ArrowRight size={16}/></button></div>}
        </div>
      </div>}

      {activePhoto && <div className="lightbox" onClick={() => setActivePhoto(null)}><button aria-label="Close image"><X/></button><img src={activePhoto} alt="Grandeur gallery enlarged"/></div>}
      <a className="whatsapp-float" href={`${WA_BASE}?text=${encodeURIComponent("Hello Grandeur Resorts & Hotels, I would like to make an enquiry.")}`} target="_blank" rel="noreferrer" aria-label="Contact Grandeur on WhatsApp"><Send size={19}/></a>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
