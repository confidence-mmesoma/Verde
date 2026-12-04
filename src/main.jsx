import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Sun,
  House,
  Building2,
  BatteryCharging,
  ShieldCheck,
  Leaf,
  Zap,
  Wrench,
  ChevronDown,
  Check,
  Star,
  Phone,
  Mail,
  MapPin,
  Calculator,
  Clock3,
  BadgeCheck,
  CircleHelp,
  Instagram,
  Linkedin,
  Facebook,
  Play,
  Plus,
  Minus,
  Send,
  Sparkles,
} from "lucide-react";
import "./styles.css";

const photos = {
  hero: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=88",
  roof: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=85",
  install:
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=85",
  home: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  commercial:
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=85",
  worker:
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85",
  panels:
    "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=85",
};

const services = [
  {
    icon: House,
    no: "01",
    title: "Residential solar",
    text: "Reliable power for everyday living. We design a system around your home, energy habits and budget.",
    tag: "For your home",
  },
  {
    icon: Building2,
    no: "02",
    title: "Commercial solar",
    text: "Reduce operating costs and keep your business moving with an intelligently designed energy system.",
    tag: "For your business",
  },
  {
    icon: BatteryCharging,
    no: "03",
    title: "Battery storage",
    text: "Store the energy you generate and keep essential appliances running when the grid goes down.",
    tag: "Energy independence",
  },
  {
    icon: Wrench,
    no: "04",
    title: "Installation & care",
    text: "Professional installation, system checks and ongoing maintenance to keep your investment performing.",
    tag: "Long-term support",
  },
];
const products = [
  {
    type: "Panels",
    name: "High-efficiency solar panels",
    detail: "Monocrystalline · High output",
    image: photos.panels,
    badge: "Popular",
  },
  {
    type: "Inverters",
    name: "Hybrid solar inverter",
    detail: "Smart conversion · Grid ready",
    image: photos.install,
    badge: "Smart choice",
  },
  {
    type: "Batteries",
    name: "Lithium battery storage",
    detail: "Long-life · Expandable capacity",
    image: photos.roof,
    badge: "Reliable",
  },
];
const projects = [
  {
    title: "A brighter home in the city",
    type: "Residential",
    size: "5.5 kW system",
    image: photos.home,
    location: "Residential installation",
  },
  {
    title: "Powering a growing business",
    type: "Commercial",
    size: "15 kW system",
    image: photos.commercial,
    location: "Commercial installation",
  },
  {
    title: "Energy that works harder",
    type: "Residential",
    size: "8 kW + storage",
    image: photos.install,
    location: "Hybrid solar installation",
  },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Verde home">
      <span className="brand-mark">
        <span />
        <span />
        <span />
      </span>
      <span>
        verde<span className="brand-dot">.</span>
      </span>
    </a>
  );
}
function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}) {
  const cls = `btn btn-${variant} ${className}`;
  return href ? (
    <a className={cls} href={href}>
      {children}
    </a>
  ) : (
    <button className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
function Header({ onQuote }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["Solutions", "#solutions"],
    ["Services", "#services"],
    ["Our work", "#projects"],
    ["About", "#about"],
  ];
  return (
    <header className="header">
      <div className="nav-wrap">
        <Logo />
        <nav className={open ? "nav nav-open" : "nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="mobile-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact us
          </a>
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href="tel:+2348000000000">
            <Phone size={15} /> Talk to an expert
          </a>
          <Button onClick={onQuote}>
            Get a quote <ArrowUpRight size={16} />
          </Button>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span /> {children}
    </div>
  );
}
function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
function QuoteModal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  if (!open) return null;
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          <X />
        </button>
        {sent ? (
          <div className="success-state">
            <div className="success-icon">
              <Check />
            </div>
            <h2>Thanks for reaching out.</h2>
            <p>
              Your request has been captured in this demo. Connect the form to
              your email or CRM to receive real enquiries.
            </p>
            <Button onClick={onClose}>
              Done <ArrowRight size={16} />
            </Button>
          </div>
        ) : (
          <>
            <Eyebrow>LET'S TALK ENERGY</Eyebrow>
            <h2>Let's find your solar fit.</h2>
            <p className="modal-intro">
              Tell us a little about your project. Our team will help you take
              the next step.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="quote-form"
            >
              <label>
                Full name
                <input required placeholder="Your name" />
              </label>
              <label>
                Email address
                <input required type="email" placeholder="you@example.com" />
              </label>
              <label>
                Phone number
                <input required type="tel" placeholder="+234" />
              </label>
              <label>
                I'm interested in
                <select defaultValue="">
                  <option value="" disabled>
                    Select a solution
                  </option>
                  <option>Residential solar</option>
                  <option>Commercial solar</option>
                  <option>Battery storage</option>
                  <option>Maintenance</option>
                </select>
              </label>
              <label className="full-field">
                Tell us about your project
                <textarea
                  rows="3"
                  placeholder="What would you like to power?"
                />
              </label>
              <button className="btn btn-primary full-field" type="submit">
                Request my consultation <ArrowRight size={17} />
              </button>
            </form>
            <p className="form-note">
              <ShieldCheck size={14} /> Your information stays private.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
function CalculatorSection({ onQuote }) {
  const [home, setHome] = useState("3-bedroom home");
  const [loads, setLoads] = useState([
    "Lights & fans",
    "Refrigerator",
    "Television",
  ]);
  const [backup, setBackup] = useState("8–12 hours");
  const options = [
    "Lights & fans",
    "Refrigerator",
    "Television",
    "Air conditioner",
    "Water pump",
    "Computer / office equipment",
  ];
  const estimate = useMemo(() => {
    let base =
      home === "Apartment"
        ? 2.5
        : home === "3-bedroom home"
          ? 4
          : home === "Large home"
            ? 7
            : 10;
    let extra = loads.reduce(
      (s, l) =>
        s +
        ({
          "Lights & fans": 0.5,
          Refrigerator: 0.8,
          Television: 0.3,
          "Air conditioner": 1.8,
          "Water pump": 0.8,
          "Computer / office equipment": 0.7,
        }[l] || 0),
      0,
    );
    return Math.max(1.5, Math.round((base + extra) * 10) / 10);
  }, [home, loads]);
  const toggle = (item) =>
    setLoads((old) =>
      old.includes(item) ? old.filter((x) => x !== item) : [...old, item],
    );
  return (
    <section className="calculator-section" id="calculator">
      <div className="calculator-copy">
        <Eyebrow>YOUR ENERGY, YOUR WAY</Eyebrow>
        <h2>Not sure what size system you need?</h2>
        <p>
          Start with a few details. Our simple guide gives you a starting point
          for a conversation with a solar specialist.
        </p>
        <div className="calc-assurance">
          <span>
            <ShieldCheck size={18} />
          </span>
          <div>
            <b>No guesswork. No pressure.</b>
            <small>
              A proper assessment always comes before a final recommendation.
            </small>
          </div>
        </div>
      </div>
      <div className="calculator-card">
        <div className="calc-top">
          <div>
            <span className="calc-kicker">VERDE SOLAR GUIDE</span>
            <h3>Find your starting point</h3>
          </div>
          <div className="calc-icon">
            <Calculator />
          </div>
        </div>
        <label className="field-label">
          What best describes your property?
        </label>
        <select
          value={home}
          onChange={(e) => setHome(e.target.value)}
          className="calc-select"
        >
          <option>Apartment</option>
          <option>3-bedroom home</option>
          <option>Large home</option>
          <option>Small business</option>
        </select>
        <label className="field-label">What do you need to power?</label>
        <div className="load-grid">
          {options.map((item) => (
            <button
              key={item}
              onClick={() => toggle(item)}
              className={
                loads.includes(item) ? "load-option selected" : "load-option"
              }
            >
              <span className="check-square">
                {loads.includes(item) && <Check size={12} />}
              </span>
              {item}
            </button>
          ))}
        </div>
        <label className="field-label">Preferred backup time</label>
        <div className="backup-options">
          {["4–8 hours", "8–12 hours", "12+ hours"].map((x) => (
            <button
              key={x}
              className={
                backup === x ? "backup-choice active" : "backup-choice"
              }
              onClick={() => setBackup(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="estimate">
          <div>
            <small>YOUR INITIAL SYSTEM RANGE</small>
            <strong>
              {(estimate - 1).toFixed(1)}–{(estimate + 1).toFixed(1)} <i>kW</i>
            </strong>
            <span>Indicative only · subject to load assessment</span>
          </div>
          <Button onClick={onQuote}>
            Get my assessment <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
function App() {
  const [modal, setModal] = useState(false);
  const [productFilter, setProductFilter] = useState("All");
  const [faq, setFaq] = useState(0);
  const [projectFilter, setProjectFilter] = useState("All");
  const filteredProducts = products.filter(
    (p) => productFilter === "All" || p.type === productFilter,
  );
  const filteredProjects = projects.filter(
    (p) => projectFilter === "All" || p.type === projectFilter,
  );
  const faqs = [
    [
      "How do I know what size solar system I need?",
      "It depends on the appliances you want to power, how long you need backup and your daily energy use. Our solar guide gives you a starting point, then a specialist can complete a proper load assessment.",
    ],
    [
      "Can I add batteries to my system later?",
      "Yes. We can plan an expandable system from the beginning, subject to equipment compatibility and the design of your installation.",
    ],
    [
      "Do solar panels work on cloudy days?",
      "Solar panels can still generate electricity in cloudy conditions, although output is generally lower than on bright sunny days.",
    ],
    [
      "Do you provide maintenance after installation?",
      "A well-designed system should be checked periodically. VERDE offers inspection and maintenance options to help keep your system operating properly.",
    ],
  ];
  return (
    <>
      <Header onQuote={() => setModal(true)} />
      <main>
        <section className="hero" id="home">
          <div
            className="hero-image"
            style={{ backgroundImage: "url('/image.png')" }}
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <Eyebrow>POWER THAT MOVES YOU FORWARD</Eyebrow>
            <h1>
              Make room for
              <br />
              <em>better energy.</em>
            </h1>
            <p>
              Thoughtfully designed solar solutions for homes and businesses
              ready for a more dependable way to power life.
            </p>
            <div className="hero-actions">
              <Button onClick={() => setModal(true)}>
                Explore your solar options <ArrowUpRight size={17} />
              </Button>
              <a href="#projects" className="text-link">
                <span className="play-circle">
                  <Play size={12} fill="currentColor" />
                </span>{" "}
                See what we've built
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars">
                <span>V</span>
                <span>+</span>
                <span>✓</span>
              </div>
              <div>
                <b>Energy designed around you</b>
                <small>From first conversation to aftercare</small>
              </div>
              <div className="hero-proof-divider" />
              <div className="hero-proof-stat">
                <strong>
                  01<span>/</span>04
                </strong>
                <small>Powering a better future</small>
              </div>
            </div>
          </div>
          <div className="hero-side-note">
            <span>01 — CLEAN ENERGY</span>
            <span className="side-line" />
            <span>BUILT FOR REAL LIFE</span>
          </div>
          <a className="scroll-cue" href="#intro">
            SCROLL TO EXPLORE <span />
          </a>
        </section>
        <section className="intro section-pad" id="intro">
          <div className="intro-left">
            <Eyebrow>A SMARTER WAY TO POWER</Eyebrow>
            <h2>
              Energy should work
              <br /> <span>for you.</span>
            </h2>
          </div>
          <div className="intro-right">
            <p className="intro-lead">
              Your energy needs are personal. Your solar solution should be too.
            </p>
            <p>
              At VERDE, we bring together quality equipment, thoughtful system
              design and professional installation to help you take control of
              your energy with confidence.
            </p>
            <a href="#about" className="under-link">
              Get to know VERDE <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <section className="services-section section-pad" id="services">
          <div className="section-top">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title={
                <>
                  One partner. <span>Complete energy care.</span>
                </>
              }
              description="From your first solar consultation to years of dependable performance, we've got the details covered."
            />
            <a href="#contact" className="under-link top-link">
              Explore all services <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <article className="service-card" key={s.no}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <s.icon size={22} />
                  </span>
                  <span className="service-no">{s.no}</span>
                </div>
                <div>
                  <span className="service-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#contact" aria-label={`Enquire about ${s.title}`}>
                    <ArrowUpRight size={19} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="feature-section" id="about">
          <div className="feature-photo">
            <img
              src={photos.worker}
              alt="Solar technician working on an installation"
            />
            <div className="photo-stamp">
              <Sun size={21} />
              <span>
                ENERGY
                <br />
                WITH PURPOSE
              </span>
            </div>
          </div>
          <div className="feature-copy">
            <Eyebrow>THE VERDE DIFFERENCE</Eyebrow>
            <h2>
              Good energy is
              <br />
              more than a<br />
              <span>solar panel.</span>
            </h2>
            <p>
              It's knowing your system was designed for your needs, installed
              with care and supported by people who are here when you need them.
            </p>
            <div className="feature-points">
              <div>
                <span>
                  <BadgeCheck />
                </span>
                <div>
                  <b>Designed around your needs</b>
                  <small>Recommendations shaped by your real energy use.</small>
                </div>
              </div>
              <div>
                <span>
                  <ShieldCheck />
                </span>
                <div>
                  <b>Quality you can count on</b>
                  <small>
                    Carefully selected equipment and considered installation.
                  </small>
                </div>
              </div>
              <div>
                <span>
                  <Clock3 />
                </span>
                <div>
                  <b>Support beyond installation</b>
                  <small>
                    Guidance and maintenance to help protect your investment.
                  </small>
                </div>
              </div>
            </div>
            <Button onClick={() => setModal(true)}>
              Why choose VERDE <ArrowUpRight size={16} />
            </Button>
          </div>
        </section>
        <section className="solutions-section section-pad" id="solutions">
          <div className="section-top">
            <SectionHeading
              eyebrow="BUILT AROUND YOUR NEEDS"
              title={
                <>
                  The right solution
                  <br />
                  <span>changes everything.</span>
                </>
              }
              description="Explore the building blocks of a smarter, more resilient energy setup."
            />
            <div className="solution-arrows">
              <button aria-label="Previous">
                <ArrowRight className="flip" />
              </button>
              <button aria-label="Next">
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="solution-grid">
            <article className="solution-main">
              <img src={photos.home} alt="Contemporary home" />
              <div className="solution-overlay">
                <span>01 / HOME</span>
                <h3>
                  For the way
                  <br />
                  you live.
                </h3>
                <p>
                  Dependable energy for the moments that make a house a home.
                </p>
                <a href="#calculator">
                  Explore home solar <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
            <article className="solution-small solution-commercial">
              <img src={photos.commercial} alt="Commercial solar energy" />
              <div>
                <span>02 / BUSINESS</span>
                <h3>
                  For the way
                  <br />
                  you work.
                </h3>
                <a href="#contact">
                  Explore business solar <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
            <article className="solution-small solution-storage">
              <div className="storage-art">
                <BatteryCharging size={56} />
                <span>
                  STORE MORE.
                  <br />
                  WASTE LESS.
                </span>
              </div>
              <div>
                <span>03 / STORAGE</span>
                <h3>
                  Power that
                  <br />
                  stays with you.
                </h3>
                <a href="#contact">
                  Explore battery storage <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          </div>
        </section>
        <CalculatorSection onQuote={() => setModal(true)} />
        <section className="products-section section-pad" id="products">
          <div className="section-top">
            <SectionHeading
              eyebrow="THE RIGHT COMPONENTS"
              title={
                <>
                  Quality at every
                  <br />
                  <span>connection.</span>
                </>
              }
              description="A dependable solar system starts with components selected to work together."
            />
            <a href="#contact" className="under-link top-link">
              Ask about our products <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="filter-row">
            {["All", "Panels", "Inverters", "Batteries"].map((f) => (
              <button
                className={productFilter === f ? "filter active" : "filter"}
                key={f}
                onClick={() => setProductFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {filteredProducts.map((p, i) => (
              <article className="product-card" key={p.name}>
                <div className="product-image">
                  <img src={p.image} alt={p.name} />
                  <span>{p.badge}</span>
                  <button
                    onClick={() => setModal(true)}
                    aria-label={`Enquire about ${p.name}`}
                  >
                    <ArrowUpRight />
                  </button>
                </div>
                <div className="product-info">
                  <small>{p.type.toUpperCase()}</small>
                  <h3>{p.name}</h3>
                  <p>{p.detail}</p>
                  <a href="#contact">
                    Enquire about this <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="product-disclaimer">
            Product availability and specifications are confirmed during
            consultation. Images are illustrative.
          </p>
        </section>
        <section className="stats-band">
          <div className="stats-intro">
            <Eyebrow>THE VERDE STANDARD</Eyebrow>
            <h2>
              Built on the
              <br />
              <span>things that matter.</span>
            </h2>
          </div>
          <div className="stats-list">
            <div>
              <strong>01</strong>
              <span>
                Thoughtful
                <br />
                system design
              </span>
            </div>
            <div>
              <strong>02</strong>
              <span>
                Quality-first
                <br />
                equipment
              </span>
            </div>
            <div>
              <strong>03</strong>
              <span>
                Professional
                <br />
                installation
              </span>
            </div>
            <div>
              <strong>04</strong>
              <span>
                Long-term
                <br />
                care & support
              </span>
            </div>
          </div>
        </section>
        <section className="projects-section section-pad" id="projects">
          <div className="section-top">
            <SectionHeading
              eyebrow="A LOOK AT WHAT'S POSSIBLE"
              title={
                <>
                  Real spaces. <span>Better energy.</span>
                </>
              }
              description="Every project begins with understanding how people live and work."
            />
            <div className="project-filters">
              {["All", "Residential", "Commercial"].map((f) => (
                <button
                  key={f}
                  className={projectFilter === f ? "filter active" : "filter"}
                  onClick={() => setProjectFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {filteredProjects.map((p, i) => (
              <article className="project-card" key={p.title}>
                <div className="project-img">
                  <img src={p.image} alt={p.title} />
                  <span>{p.type}</span>
                  <a href="#contact">
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="project-meta">
                  <div>
                    <h3>{p.title}</h3>
                    <small>{p.location}</small>
                  </div>
                  <b>{p.size}</b>
                </div>
              </article>
            ))}
          </div>
          <div className="project-note">
            <Sparkles size={17} /> Concept portfolio imagery — replace with
            VERDE's verified completed installations before launch.
          </div>
        </section>
        <section className="testimonial-section">
          <div className="testimonial-inner">
            <div className="testimonial-visual">
              <img src={photos.roof} alt="Solar panels on a roof" />
              <div className="testimonial-caption">
                <span>THE VERDE PROMISE</span>
                <b>
                  Confidence in
                  <br />
                  every connection.
                </b>
              </div>
            </div>
            <div className="testimonial-copy">
              <Eyebrow>THE EXPERIENCE MATTERS</Eyebrow>
              <div className="stars">★★★★★</div>
              <blockquote>
                “The best energy solution is one that feels right long after
                installation day.”
              </blockquote>
              <p>
                We believe a great customer experience comes from clear advice,
                honest expectations and support that doesn't disappear after the
                work is done.
              </p>
              <div className="quote-author">
                <span className="author-mark">V</span>
                <div>
                  <b>The VERDE approach</b>
                  <small>Our commitment to every customer</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="faq-section section-pad">
          <div className="faq-heading">
            <Eyebrow>GOOD QUESTIONS</Eyebrow>
            <h2>
              A little more
              <br />
              <span>clarity.</span>
            </h2>
            <p>
              Thinking about solar? Here are a few things people often ask
              before getting started.
            </p>
            <a href="#contact" className="under-link">
              Still have a question? Talk to us <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <div className={faq === i ? "faq-item open" : "faq-item"} key={q}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}>
                  <span>0{i + 1}</span>
                  <b>{q}</b>
                  <i>{faq === i ? <Minus /> : <Plus />}</i>
                </button>
                {faq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section className="cta-section" id="contact">
          <div
            className="cta-bg"
            style={{ backgroundImage: `url(${photos.hero})` }}
          />
          <div className="cta-content">
            <Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
            <h2>
              Ready for a brighter
              <br />
              <em>kind of power?</em>
            </h2>
            <p>Let's talk about what better energy could look like for you.</p>
            <Button onClick={() => setModal(true)}>
              Start your solar journey <ArrowUpRight size={17} />
            </Button>
          </div>
          <div className="cta-bottom">
            <span>VERDE — POWER A BRIGHTER TOMORROW</span>
            <span>
              LET'S MAKE IT HAPPEN <ArrowUpRight size={14} />
            </span>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Thoughtful solar solutions for a brighter, more dependable energy
              future.
            </p>
            <div className="socials">
              <a href="#contact" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#contact" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href="#contact" aria-label="Facebook">
                <Facebook />
              </a>
            </div>
          </div>
          <div className="footer-col">
            <b>EXPLORE</b>
            <a href="#about">About VERDE</a>
            <a href="#services">Our services</a>
            <a href="#solutions">Solutions</a>
            <a href="#projects">Our work</a>
          </div>
          <div className="footer-col">
            <b>GET STARTED</b>
            <a href="#calculator">Solar guide</a>
            <a href="#products">Products</a>
            <a href="#contact">Request a quote</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-contact">
            <b>LET'S TALK ENERGY</b>
            <a href="mailto:hello@verde.example">
              <Mail size={16} /> hello@verde.example
            </a>
            <a href="tel:+2348000000000">
              <Phone size={16} /> +234 800 000 0000
            </a>
            <span>
              <MapPin size={16} /> Serving homes & businesses
            </span>
            <small>
              Replace demo contact details with your official business
              information.
            </small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} VERDE Energy. All rights reserved.
          </span>
          <span>
            Designed for a brighter tomorrow <Leaf size={14} />
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
      <QuoteModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
