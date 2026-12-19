import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Wifi, RadioTower,
  Network, ShieldCheck, Gauge, Headset, Server, Cable, Globe2,
  CheckCircle2, MapPin, Mail, Phone, Zap, Building2, Send, Activity,
  ChevronRight, Sparkles
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CONTACT = {
  phone: "+91 8082 85 3030",
  phoneLink: "+918082853030",
  email: "info@aliendns.in",
  address: "Off 1&2, Hanuman Prasadik Building, Shivaji chowck, Kalyan West, 421301."
};

const services = [
  {
    number: "01",
    icon: Network,
    title: "Bulk Internet Bandwidth",
    text: "Optimised pure internet bandwidth for ISPs and network operators, with routing options designed around your network requirements.",
    tag: "For network operators"
  },
  {
    number: "02",
    icon: Wifi,
    title: "Fiber Broadband",
    text: "High-speed broadband connectivity for homes and businesses, with plans and availability confirmed for your location.",
    tag: "For end users"
  },
  {
    number: "03",
    icon: RadioTower,
    title: "ISP / WISP Partnership",
    text: "Build your internet service business with bandwidth access and technical guidance from an experienced connectivity partner.",
    tag: "For entrepreneurs"
  }
];

const advantages = [
  { icon: Activity, title: "Uptime & reliability", text: "Network-focused operations supported by professionals experienced in engineering and software integration." },
  { icon: Gauge, title: "Optimised bandwidth", text: "Traffic routing and peering options designed to help network operators manage uplink costs." },
  { icon: Server, title: "Technology-led", text: "Ongoing attention to server infrastructure, data-centre redundancy and security improvements." },
  { icon: Headset, title: "NOC support", text: "Support from a trained team for network operations and service-related assistance." },
  { icon: ShieldCheck, title: "Premium standards", text: "Internet and cloud solutions shaped around business connectivity and productivity needs." },
  { icon: Cable, title: "Carrier connectivity", text: "The existing website lists connectivity with Tata Communications, Airtel and Vodafone Idea." }
];

const franchiseNeeds = [
  "Your wired or wireless last-mile network",
  "A licensed bandwidth provider in India",
  "Technical knowledge or a capable technical team",
  "A clear business plan"
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Alien DNS home">
      <span className="brand-mark"><span /><span /><span /></span>
      <span className="brand-name">ALIEN<span>DNS</span><small>CONNECTIVITY REDEFINED</small></span>
    </a>
  );
}

function NetworkVisual() {
  return (
    <div className="network-visual" aria-label="Abstract illustration of a connected global network">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-orbit orbit-three" />
      <div className="visual-globe">
        <div className="globe-grid" />
        <div className="globe-shine" />
        <span className="node node-a" /><span className="node node-b" />
        <span className="node node-c" /><span className="node node-d" />
        <span className="node node-e" />
        <svg className="connection-lines" viewBox="0 0 500 500" aria-hidden="true">
          <path d="M95 180 L190 105 L310 145 L390 235 L290 340 L155 310 Z" />
          <path d="M190 105 L250 245 L390 235 M95 180 L250 245 L155 310 M250 245 L310 145" />
        </svg>
      </div>
      <div className="float-card card-latency"><span className="live-dot" /><div><small>NETWORK STATUS</small><b>Always connected</b></div><Activity size={18} /></div>
      <div className="float-card card-bandwidth"><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div><div><small>BUILT FOR</small><b>High-capacity networks</b></div></div>
      <div className="visual-caption"><span /> CONNECTING PEOPLE & POSSIBILITIES</div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Services", "#services"], ["Why Alien", "#why-us"], ["Franchise", "#franchise"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Talk to our team <ArrowUpRight size={16} /></a>
        </nav>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function SectionLabel({ children }) {
  return <div className="section-label"><span />{children}</div>;
}

function App() {
  const root = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "Bulk bandwidth", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 34, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.15
      });
      gsap.from(".network-visual", {
        scale: 0.88, opacity: 0, duration: 1.25, ease: "power3.out", delay: 0.25
      });
      gsap.to(".visual-globe", {
        y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".card-latency", {
        y: -9, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".card-bandwidth", {
        y: 9, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 42, opacity: 0, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true }
        });
      });
      gsap.utils.toArray(".service-card").forEach((card, index) => {
        gsap.from(card, {
          y: 35, opacity: 0, duration: 0.7, delay: index * 0.12, ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true }
        });
      });
      gsap.from(".stat-item", {
        y: 20, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power2.out",
        scrollTrigger: { trigger: ".stats-strip", start: "top 90%", once: true }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  function submitForm(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Alien DNS enquiry — ${form.interest}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nInterested in: ${form.interest}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div ref={root} className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <Header />

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <SectionLabel>INTERNET THAT MOVES BUSINESS</SectionLabel>
              <h1>Connectivity<br />without <span>limits.</span></h1>
              <p className="hero-lead">Powering networks, businesses and communities with optimised internet bandwidth and high-speed fiber broadband solutions.</p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">Explore connectivity <ArrowRight size={18} /></a>
                <a href="#services" className="btn btn-ghost">Discover our services <ArrowDown size={17} /></a>
              </div>
              <div className="hero-note"><span className="note-line" /> Built for ISPs, businesses and connected homes.</div>
            </div>
            <NetworkVisual />
          </div>
          <div className="hero-bottom">
            <span>01 / CONNECTIVITY</span><span className="hero-scroll">SCROLL TO EXPLORE <ArrowDown size={14} /></span>
          </div>
        </section>

        <section className="stats-strip">
          <div className="stats-inner">
            <div className="stat-item"><span className="stat-icon"><Network size={19} /></span><div><b>Bulk bandwidth</b><small>For ISPs & operators</small></div></div>
            <div className="stat-item"><span className="stat-icon"><Wifi size={19} /></span><div><b>Fiber broadband</b><small>For connected users</small></div></div>
            <div className="stat-item"><span className="stat-icon"><RadioTower size={19} /></span><div><b>ISP / WISP support</b><small>For growing networks</small></div></div>
            <div className="stat-item"><span className="stat-icon"><Headset size={19} /></span><div><b>Network assistance</b><small>Talk to our team</small></div></div>
          </div>
        </section>

        <section className="section section-pad" id="services">
          <div className="section-heading reveal">
            <div><SectionLabel>WHAT WE CONNECT</SectionLabel><h2>Internet solutions<br /><span>built around you.</span></h2></div>
            <p>From upstream bandwidth to last-mile broadband, Alien DNS works across the connectivity chain to help keep people and businesses online.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return <article className="service-card" key={service.number}>
                <div className="service-top"><span>{service.number}</span><Icon size={25} /></div>
                <div className="service-icon"><Icon size={25} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="service-bottom"><span>{service.tag}</span><a href="#contact" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={19} /></a></div>
              </article>;
            })}
          </div>
        </section>

        <section className="bandwidth-section section-pad">
          <div className="bandwidth-visual reveal">
            <div className="data-rings"><div /><div /><div /><div /></div>
            <div className="data-core"><Globe2 size={58} strokeWidth={1.1} /><span>ALIEN DNS</span></div>
            <div className="data-chip chip-one"><span /> ROUTE OPTIMISATION</div>
            <div className="data-chip chip-two"><span /> PEERING OPTIONS</div>
            <div className="data-chip chip-three"><span /> NETWORK READY</div>
          </div>
          <div className="bandwidth-copy reveal">
            <SectionLabel>FOR INTERNET SERVICE PROVIDERS</SectionLabel>
            <h2>More than bandwidth.<br /><span>A smarter route forward.</span></h2>
            <p>Alien DNS describes its bulk bandwidth offering as pure internet bandwidth supported by primary uplinks and bilateral peering content access. Its approach focuses on optimised traffic routes and helping ISPs manage uplink costs.</p>
            <ul className="check-list">
              <li><CheckCircle2 /> Bulk bandwidth for network operators</li>
              <li><CheckCircle2 /> Peering and traffic-routing options</li>
              <li><CheckCircle2 /> Connectivity discussions tailored to your network</li>
            </ul>
            <a href="#contact" className="text-link">Discuss your bandwidth needs <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="why-section section-pad" id="why-us">
          <div className="section-heading reveal">
            <div><SectionLabel>THE ALIEN DNS APPROACH</SectionLabel><h2>Why teams choose<br /><span>reliable connections.</span></h2></div>
            <p>Connectivity is more than a pipe. It takes thoughtful routing, dependable infrastructure and people who understand networks.</p>
          </div>
          <div className="advantages-grid">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return <article className="advantage reveal" key={item.title}>
                <span className="advantage-number">0{index + 1}</span>
                <div className="advantage-icon"><Icon size={22} /></div>
                <h3>{item.title}</h3><p>{item.text}</p>
              </article>;
            })}
          </div>
          <div className="partner-band reveal">
            <span className="partner-caption">CARRIER CONNECTIONS REFERENCED ON THE CURRENT WEBSITE</span>
            <div className="partner-names"><b>TATA</b><b>Airtel</b><b>VI<span>.</span></b></div>
            <small>Partnership and route availability should be confirmed directly with Alien DNS.</small>
          </div>
        </section>

        <section className="franchise-section section-pad" id="franchise">
          <div className="franchise-orb"><div className="orb-ring" /><div className="orb-ring ring-two" /><Building2 size={76} strokeWidth={1} /><span>YOUR NETWORK<br /><b>OUR SUPPORT</b></span></div>
          <div className="franchise-copy reveal">
            <SectionLabel>BUILD WITH ALIEN DNS</SectionLabel>
            <h2>Start your own<br /><span>ISP business.</span></h2>
            <p>Have a wired or wireless last-mile network? Alien DNS invites entrepreneurs and network operators to explore an ISP/WISP franchise partnership with bandwidth access and technical support.</p>
            <div className="requirements">
              {franchiseNeeds.map((need, i) => <div className="requirement" key={need}><span>0{i + 1}</span>{need}</div>)}
            </div>
            <a href="#contact" className="btn btn-primary">Explore franchise opportunity <ArrowRight size={18} /></a>
          </div>
        </section>

        <section className="coverage-section section-pad">
          <div className="coverage-card reveal">
            <div className="coverage-content">
              <SectionLabel>LET'S GET YOU CONNECTED</SectionLabel>
              <h2>One conversation<br />can start a <span>better network.</span></h2>
              <p>The current Alien DNS website references Mumbai and Kalyan. Contact the team to confirm service availability, feasibility and current plans for your location.</p>
              <a href="#contact" className="btn btn-light">Check your requirements <ArrowRight size={18} /></a>
            </div>
            <div className="coverage-map" aria-hidden="true">
              <div className="map-grid" /><div className="map-route route-a" /><div className="map-route route-b" />
              <span className="map-pin pin-mumbai"><MapPin size={18} fill="currentColor" /><b>MUMBAI</b></span>
              <span className="map-pin pin-kalyan"><MapPin size={18} fill="currentColor" /><b>KALYAN</b></span>
              <div className="map-pulse" />
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <SectionLabel>CONTACT ALIEN DNS</SectionLabel>
              <h2>Let's talk about<br /><span>your connection.</span></h2>
              <p>Tell us what you're building or where you need connectivity. The team can help you discuss bandwidth, broadband and franchise enquiries.</p>
              <div className="contact-details">
                <a href={`tel:${CONTACT.phoneLink}`}><span><Phone size={19} /></span><div><small>CALL OUR TEAM</small><b>{CONTACT.phone}</b></div><ArrowUpRight size={17} /></a>
                <a href={`mailto:${CONTACT.email}`}><span><Mail size={19} /></span><div><small>EMAIL US</small><b>{CONTACT.email}</b></div><ArrowUpRight size={17} /></a>
                <div className="address-row"><span><MapPin size={19} /></span><div><small>VISIT US</small><b>{CONTACT.address}</b></div></div>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={submitForm}>
              <div className="form-heading"><div><span>01 — ENQUIRY FORM</span><h3>How can we help?</h3></div><Send size={22} /></div>
              <div className="form-row">
                <label>Your name<input required name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" /></label>
                <label>Email address<input required type="email" name="email" value={form.email} onChange={updateForm} placeholder="you@company.com" /></label>
              </div>
              <div className="form-row">
                <label>Phone number<input name="phone" value={form.phone} onChange={updateForm} placeholder="+91" /></label>
                <label>I'm interested in<select name="interest" value={form.interest} onChange={updateForm}><option>Bulk bandwidth</option><option>Fiber broadband</option><option>ISP / WISP franchise</option><option>Business connectivity</option><option>Other enquiry</option></select></label>
              </div>
              <label>Message<textarea required rows="4" name="message" value={form.message} onChange={updateForm} placeholder="Tell us a little about your requirements..." /></label>
              <button className="btn btn-primary submit-btn" type="submit">Send enquiry <ArrowRight size={18} /></button>
              {sent && <p className="form-note">Your email app should open with the enquiry details. If it doesn't, email us at {CONTACT.email}.</p>}
              <p className="privacy-note">Submitting opens your email app with the details you entered. No information is stored on this website.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand"><Logo /><p>Connectivity solutions for network operators, businesses and connected communities.</p></div>
          <div className="footer-links"><b>EXPLORE</b><a href="#services">Our services</a><a href="#why-us">Why Alien DNS</a><a href="#franchise">ISP franchise</a><a href="#contact">Contact</a></div>
          <div className="footer-links"><b>GET IN TOUCH</b><a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><span>Kalyan West, Maharashtra</span></div>
          <a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Alien DNS. All rights reserved.</span><span>Designed for a more connected world.</span></div>
      </footer>

      <a className="floating-contact" href={`https://wa.me/${CONTACT.phoneLink.replace("+", "")}`} target="_blank" rel="noreferrer" aria-label="Contact Alien DNS on WhatsApp"><Phone size={19} /></a>
    </div>
  );
}

export default App;
