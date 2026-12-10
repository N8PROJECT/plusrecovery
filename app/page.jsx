"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowDown, ArrowRight, BatteryCharging, Bike, Car, Check, Clock3, LifeBuoy, Mail, MapPin, Menu, Phone, Quote, ShieldCheck, Truck, Wallet, X } from "lucide-react";

const phone = "tel:+6592303409";
const email = "plusrecoveryservices@gmail.com";
const facebook = "https://www.facebook.com/PlusRecoveryServices/";
const carousell = "https://www.carousell.sg/u/plusrecoveryservices/";
const maps = "https://share.google/cSY298keZvwGos3BF";
const nav = [["Home", "home"], ["About us", "about"], ["Services", "services"], ["Updates", "updates"], ["Reviews", "reviews"], ["Contact", "contact"]];

const heroImages = ["recovery", "roadside", "towing"];

const services = [
  { icon: Car, title: "Car Towing", copy: "Breakdown, accident and midnight towing across Singapore." },
  { icon: Bike, title: "Motorcycle Towing", copy: "Round-the-clock recovery for motorcycles across the island." },
  { icon: Truck, title: "4WD & Vehicle Recovery", copy: "King dolly towing for 4WDs, plus crane-out and winch-out recovery." },
  { icon: BatteryCharging, title: "Battery & Jump-Start", copy: "Mobile jump-start for cars and bikes. Battery replacement from S$80." },
  { icon: LifeBuoy, title: "Tyre & Lockout Help", copy: "On-site tyre repair for cars and bikes, and help opening locked vehicle doors." },
  { icon: ShieldCheck, title: "Car Park Recovery", copy: "Recovery from basements, multi-storey car parks and tight ramps, subject to access." },
];

const benefits = [
  { icon: Clock3, title: "On Standby 24/7", copy: "Islandwide dispatch. Listed arrival estimate is 30–45 minutes after confirmation, depending on traffic." },
  { icon: ShieldCheck, title: "Careful Vehicle Handling", copy: "Customers highlight the care taken with their vehicles and the updates they receive along the way." },
  { icon: Wallet, title: "Quotes Before Dispatch", copy: "Call for your job’s quote. Published payment methods include cash, PayNow and PayLah!" },
];

const publishedRates = [
  ["Car towing, including midnight calls", "S$60 in listing titles, S$70 in the price fields"],
  ["Motorcycle towing", "S$50 in the description, S$60 in the price field"],
  ["4WD towing with a king dolly", "From S$120–130"],
  ["Winch-out or crane-out", "From S$80–100"],
  ["Car or motorcycle jump-start", "From S$50–60"],
  ["Vehicle lockout", "From S$70–90"],
  ["Car or motorcycle tyre repair", "From S$60–80"],
  ["On-site battery replacement", "From S$80"],
  ["Accident towing", "Call for a quote. Published listings differ substantially."],
];

const updates = [
  { image: "rate-notice.webp", alt: "Black and gold Plus Recovery towing rate notice", tag: "Service notice", title: "Towing rate adjustment", copy: "Our published notice announced a S$10 adjustment per towing job. Call for your current quote.", href: facebook, label: "View Facebook" },
  { image: "recovery.jpg", alt: "Plus Recovery nighttime towing job", tag: "24/7 towing", title: "Late-night car recovery", copy: "Breakdown after hours? The towing line stays open throughout the night.", href: "https://www.carousell.sg/p/midnight-car-towing-from-60-onwards-1149608934/", label: "View listing" },
  { image: "battery.jpg", alt: "Car battery installed in an engine bay", tag: "Roadside assistance", title: "On-site battery replacement", copy: "A replacement battery can be delivered and fitted where you are. Listed from S$80.", href: "https://www.carousell.sg/p/fast-onsite-battery-replacement-from-80-onwards-1438490556/", label: "View listing" },
];

const reviews = [
  { name: "aircrew", copy: "Andy was very responsive, punctual and careful." },
  { name: "reef", copy: "Great communication & towing without a hassle" },
  { name: "HilmangRudin", copy: "Towed my vehicle from Jurong to Woodlands with no issues!" },
  { name: "shamus_loco", copy: "Great tower. Highly recommended. Two thumbs up" },
  { name: "fahmie777.1", copy: "Fantastic service, towed my car to Vicom, super efficient." },
  { name: "shawntwjian", copy: "Fast and responsive!!! Definitely will recommend my friend if they require towing service." },
];

const ease = [0.22, 1, 0.36, 1];

function Reveal({ children, className = "", delay = 0, side = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className}
    initial="rest" whileInView="view" viewport={{ amount: 0.12, margin: "0px 0px -18px 0px" }}
    variants={{ rest: { opacity: reduce ? 1 : 0.65, y: reduce ? 0 : 34, x: reduce ? 0 : side }, view: { opacity: 1, y: 0, x: 0 } }}
    transition={{ duration: reduce ? 0 : 0.72, delay: reduce ? 0 : delay, ease }}>{children}</motion.div>;
}

function Brand({ inverse = false }) {
  return <Image className={inverse ? "brand inverse" : "brand"} src="/media/wordmark.webp" width={175} height={73} alt="Plus Recovery" />;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("home");
  const menuButton = useRef(null);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  useMotionValueEvent(scrollY, "change", (value) => {
    setCompact(value > 50);
    const offset = Math.min(window.innerHeight * 0.36, 190);
    const current = [...nav].reverse().find(([, id]) => document.getElementById(id)?.getBoundingClientRect().top <= offset);
    setActive(current?.[1] ?? "home");
  });

  return <>
    <div className="utility"><div className="wrap flex min-h-10 justify-between items-center gap-4">
      <a className="utility-email" href={`mailto:${email}`}><Mail size={14} />{email}</a>
      <div className="utility-right"><span><Clock3 size={14} /> 24/7 islandwide</span><a href={phone}><Phone size={14} /> +65 9230 3409</a></div>
    </div></div>
    <motion.header className={`header ${compact ? "compact" : ""}`} initial={reduce ? false : { y: -14 }} animate={{ y: 0 }} transition={{ duration: 0.45, ease }}>
      <div className="wrap nav-inner">
        <a href="#home" onClick={() => setOpen(false)}><Brand /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}{active === id && <motion.span layoutId="nav-underline" />}</a>)}
        </nav>
        <a className="nav-call" href={phone}><Phone size={16} /> Call for help</a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence initial={false}>
        {open && <motion.nav key="menu" id="mobile-menu" aria-label="Mobile navigation" className="mobile-nav" initial={{ opacity: 0, y: reduce ? 0 : -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -10 }}
          onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); } }}>
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>{label}</a>)}
          <a href={phone}>Call +65 9230 3409</a>
        </motion.nav>}
      </AnimatePresence>
      <motion.div className="progress" aria-hidden style={{ scaleX: reduce ? scrollYProgress : progress }} />
    </motion.header>
  </>;
}

function Hero() {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 });
  const [firstReady, setFirstReady] = useState(false);
  const decoded = useRef(new Set());
  const section = useRef(null);
  const reduce = useReducedMotion();
  const visible = useInView(section, { amount: 0.15 });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 65]);
  async function prepareImage(element, position) {
    if (!element?.complete || decoded.current.has(position)) return;
    try {
      await element.decode();
      decoded.current.add(position);
    } catch {
      // Leave the current image on screen if the next image fails to decode.
    } finally {
      if (position === 0) setFirstReady(true);
    }
  }
  useEffect(() => {
    if (reduce || !visible || !firstReady) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSlide((slide) => {
        const next = (slide.index + 1) % heroImages.length;
        return decoded.current.has(next) ? { index: next, previous: slide.index } : slide;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reduce, visible, firstReady]);

  return <section className="hero" ref={section} aria-label="Towing and roadside assistance">
    <motion.div className="hero-media" aria-hidden style={{ y: reduce ? 0 : y }}>
      {heroImages.map((image, position) => {
        if (position !== 0 && (!firstReady || reduce)) return null;
        const active = position === index;
        const underneath = position === previous;
        return <img key={image} alt="" width={1080} height={810}
          className={`hero-image ${active ? "hero-image-active" : underneath ? "hero-image-previous" : ""}`}
          src={`/media/hero-${image}-1080.webp`}
          srcSet={`/media/hero-${image}-640.webp 640w, /media/hero-${image}-1080.webp 1080w`}
          sizes="100vw" fetchPriority={position === 0 ? "high" : "low"}
          ref={(element) => { prepareImage(element, position); }}
          onLoad={(event) => { prepareImage(event.currentTarget, position); }}
          onError={position === 0 ? () => setFirstReady(true) : undefined}
        />;
      })}
    </motion.div>
    <div className="hero-shade" />
    <div className="wrap hero-inner">
      <motion.div initial={reduce ? false : { opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, ease }}>
        <p className="hero-eyebrow">24/7 ISLANDWIDE SERVICE</p>
        <h1>Singapore Towing &amp;<br /><em>Roadside Assistance</em></h1>
        <p className="hero-copy">Car and motorcycle recovery, day or night, wherever you are in Singapore.</p>
      </motion.div>
      <a className="button gold" href={phone}><Phone size={17} /> Call +65 9230 3409</a>
    </div>
    <div className="wrap hero-controls">
      <a href="#about" className="scroll-link"><ArrowDown size={16} /> Explore</a>
    </div>
  </section>;
}

function Heading({ title, copy }) {
  return <Reveal className="section-heading"><h2>{title}</h2><div className="divider" />{copy && <p>{copy}</p>}</Reveal>;
}

function Photo({ src, alt, className = "" }) {
  return <div className={`photo ${className}`}><Image src={`/media/${src}`} alt={alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 550px" /></div>;
}

function Reviews() {
  const [group, setGroup] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const reduce = useReducedMotion();
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const sync = () => { setPerPage(mobile.matches ? 1 : 3); setGroup(0); };
    sync();
    mobile.addEventListener("change", sync);
    return () => mobile.removeEventListener("change", sync);
  }, []);
  return <section id="reviews" className="section muted" aria-label="Customer feedback">
    <div className="wrap">
      <Heading title="Customer Feedback" />
      <p className="ratings"><a href={carousell}>5.0 · 54 Carousell account reviews</a><span aria-hidden> / </span><a href={maps}>See Google reviews</a></p>
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${group}-${perPage}`} className="card-grid" initial={{ opacity: 0, x: reduce ? 0 : 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -26 }} transition={{ duration: reduce ? 0 : 0.24 }}>
            {reviews.slice(group * perPage, (group + 1) * perPage).map(({ name, copy }) => <Reveal key={name}>
              <figure className="review"><Quote size={26} aria-hidden /><blockquote>“{copy}”</blockquote><figcaption><span aria-hidden>{name[0].toUpperCase()}</span><div><strong>{name}</strong><small>Carousell customer</small></div></figcaption></figure>
            </Reveal>)}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="dots" aria-label="Review pages">{Array.from({ length: Math.ceil(reviews.length / perPage) }, (_, page) =>
        <button key={page} type="button" onClick={() => setGroup(page)} aria-label={`Show review page ${page + 1}`} aria-pressed={group === page}><span /></button>)}</div>
    </div>
  </section>;
}

export default function Page() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div id="home" />
    <Header />
    <main id="main">
      <Hero />
      <section id="about" className="section">
        <div className="wrap split">
          <Reveal side={-25}><Photo className="framed" src="roadside.jpg" alt="Plus Recovery tow truck attached to a red sedan on a Singapore road" /></Reveal>
          <Reveal side={25} delay={0.12}>
            <p className="eyebrow">Welcome to</p>
            <h2>Plus <em>Recovery</em></h2>
            <p>Based in Singapore and established in 2021, Plus Recovery Services helps drivers and riders get their vehicles recovered or back on the road.</p>
            <ul className="checks">
              {["24-hour islandwide dispatch", "Car and motorcycle towing", "Breakdown, accident and late-night assistance", "Vehicle recovery from tight-access car parks", "Roadside help for batteries, tyres and lockouts"].map((item) => <li key={item}><Check size={15} />{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>
      <section id="services" className="section muted">
        <div className="wrap">
          <Heading title="Our Services" copy="Towing, vehicle recovery and on-site roadside assistance." />
          <div className="card-grid">
            {services.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={(index % 3) * 0.1} className="h-full">
              <article className="service"><Icon size={42} strokeWidth={1.45} aria-hidden /><h3>{title}</h3><p>{copy}</p></article>
            </Reveal>)}
          </div>
          <p className="service-note">Published towing prices vary by listing. <a href={phone}>Call for a quote</a> and share your location, vehicle and any access restrictions.</p>
          <details className="rates">
            <summary>See published price indications</summary>
            <dl>{publishedRates.map(([service, price]) => <div key={service}><dt>{service}</dt><dd>{price}</dd></div>)}</dl>
            <p>Prices shown are indications from public listings. Confirm your quote before dispatch. <a href={carousell}>View source listings</a>.</p>
          </details>
        </div>
      </section>
      <section className="emergency">
        <Image src="/media/recovery.jpg" alt="" fill sizes="100vw" />
        <Reveal className="wrap emergency-inner">
          <h2>Need a Tow Now?</h2>
          <p>Call our 24-hour hotline anywhere in Singapore.</p>
          <a className="button white" href={phone}><Phone size={17} /> Call +65 9230 3409</a>
        </Reveal>
      </section>
      <section className="section muted" aria-label="Why choose us">
        <div className="wrap split">
          <Reveal side={-25}>
            <h2>Why Choose <em>Us</em></h2>
            <div className="benefits">{benefits.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={index * 0.08}>
              <article><Icon size={27} aria-hidden /><div><h3>{title}</h3><p>{copy}</p></div></article>
            </Reveal>)}</div>
          </Reveal>
          <Reveal side={25} delay={0.12}><Photo className="framed tall" src="towing.jpg" alt="Plus Recovery truck operating inside a low-clearance car park" /></Reveal>
        </div>
      </section>
      <section id="updates" className="section">
        <div className="wrap">
          <Heading title="Latest Updates" />
          <div className="card-grid">
            {updates.map(({ image, alt, tag, title, copy, href, label }, index) => <Reveal key={title} delay={index * 0.1} className="h-full">
              <article className="news"><div className="news-media"><Photo src={image} alt={alt} className={index === 0 ? "poster" : ""} /><span>{tag}</span></div>
                <div className="news-body"><h3>{title}</h3><p>{copy}</p><a href={href}>{label} <ArrowRight size={16} /></a></div>
              </article>
            </Reveal>)}
          </div>
          <div className="all-posts"><a className="button gold" href={carousell}>View service listings <ArrowRight size={17} /></a></div>
        </div>
      </section>
      <Reviews />
    </main>
    <footer id="contact">
      <div className="contact-strip">
        <Reveal className="wrap contact-inner"><div><h2>Have a Towing Emergency?</h2><p>Available 24 hours, 7 days a week.</p></div><Truck size={60} strokeWidth={1.25} aria-hidden /><a href={phone}><Phone size={22} /> +65 9230 3409</a></Reveal>
      </div>
      <div className="footer-main">
        <div className="wrap footer-grid">
          <div><a href="#home"><Brand inverse /></a><p>Islandwide towing and roadside assistance in Singapore.</p><a className="social" href={facebook} aria-label="Plus Recovery on Facebook"><span aria-hidden>f</span></a></div>
          <div><h3>Quick Links</h3>{nav.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}<h3 className="mt-5">Recent Updates</h3>{updates.map(({ title, href }) => <a key={title} href={href}>{title}</a>)}</div>
          <div><h3>Customer Services</h3>{services.map(({ title }) => <span key={title}>{title}</span>)}<a href={carousell}>Carousell listings</a></div>
          <div><h3>Contact & Company</h3><a href={phone}>+65 9230 3409</a><a href={`mailto:${email}`}>{email}</a><a href={maps}>Google Business profile</a><p><MapPin size={14} /> Registered address<br />405 Sin Ming Avenue, #07-265<br />Sin Ming Garden, Singapore 570405</p><p>UEN 202124586N · Incorporated 14 July 2021</p></div>
        </div>
      </div>
      <div className="footer-bottom"><div className="wrap">© {new Date().getFullYear()} Plus Recovery Services Pte. Ltd.</div></div>
    </footer>
  </>;
}
