"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

/* ========== ✏️ EDIT YOUR INFO HERE ========== */
const NAME = "Shakira Maniego";
const EMAIL = "shakiramaiego@gmail.com";
const PHONE = "0970 549 1722";
const GITHUB = "https://github.com/YOUR-USERNAME";
const FACEBOOK = "https://www.facebook.com/share/1A98ssmbSN/?mibextid=wwXIfr";
const INSTAGRAM = "https://www.instagram.com/ur_kiravelle?knvt=MXc1cmVzZHJqb2VqaA%3D%3D&utm_source=qr";

const HERO_PHOTO = "shakira.pnj.jpg"; 
const ABOUT_PHOTO = "tanya.jpg"; 

const PHRASES = [
  "Learning HTML, CSS & JavaScript.",
  "Designing friendly, clean interfaces.",
  "Turning ideas into real websites.",
  "Always curious. Always building.",
];
const CHIPS = ["HTML", "CSS", "JS", "Java"];

const NAV = ["home", "about", "skills", "projects", "contact"];
const TOOLS = ["Visual Studio Code", "GitHub", "HTML", "CSS", "Java", "JavaScript"];
const SKILLS = [
  { name: "HTML & CSS", level: "Basic", pct: 35 },
  { name: "Java", level: "Basic", pct: 35 },
  { name: "JavaScript", level: "Basic", pct: 35 },
  { name: "Web Design", level: "Basic", pct: 35 },
  { name: "Programming Logic", level: "Basic", pct: 35 },
  { name: "Problem Solving", level: "Developing", pct: 25 },
];
const PROJECTS = [
  {
    title: "Burger Hauz",
    desc: "A responsive restaurant website with a hero section, story, team, menu highlights, and contact details.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://burgerhauz.vercel.app/src/images/hero_burger_right.png",
    links: [
      { label: "GitHub ↗", href: "https://github.com/YOUR-USERNAME/burgerhauz" },
      { label: "Live Preview ↗", href: "https://burgerhauz.vercel.app/" },
    ],
  },
  {
    title: "Figma Design Prototype",
    desc: "An interactive UI design prototype created in Figma as a class activity.",
    tech: ["Figma", "UI Design"],
    placeholder: "Figma",
    links: [
      {
        label: "View Prototype ↗",
        href: "https://www.figma.com/proto/6htBTkip6ob92a0aHmWuB3/maniego_act1?node-id=0-3&p=f&t=FvxbYeY5Wz3QxnBz-8&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A3&show-proto-sidebar=1&hide-ui=1",
      },
    ],
  },
  {
    title: "Your Next Project",
    desc: "Placeholder — add a short description of your next project here.",
    tech: ["Tech", "Tech"],
    placeholder: "Coming soon",
    links: [{ label: "GitHub ↗", href: "#" }],
  },
];
/* ============================================ */

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
);

// Typewriter line in the hero
function Typed() {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, p = 0, del = false, t;
    const tick = () => {
      const word = PHRASES[p];
      setText(word.slice(0, i));
      if (!del && i === word.length) { del = true; t = setTimeout(tick, 1600); return; }
      if (del && i === 0) { del = false; p = (p + 1) % PHRASES.length; }
      i += del ? -1 : 1;
      t = setTimeout(tick, del ? 30 : 65);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  return <p className="typed">{text}<span className="caret" /></p>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    // Fade-in animation when elements scroll into view
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            reveal.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 0.08 + "s";
      reveal.observe(el);
    });

    // Highlight the current section in the navbar
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((id) => spy.observe(document.getElementById(id)));

    // Scroll progress bar
    const bar = document.getElementById("progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    };
    // Cursor spotlight on cards
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousemove", onMove);

    return () => {
      reveal.disconnect(); spy.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div className="orbs" aria-hidden="true"><span className="o1" /><span className="o2" /><span className="o3" /></div>
      <div id="progress" className="progress" aria-hidden="true" />
      <a className="skip" href="#home">Skip to content</a>

      <header className={`nav ${menuOpen ? "open" : ""}`}>
        <a href="#home" className="logo">SM<span>.</span></a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav aria-label="Main">
          <ul>
            {NAV.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenuOpen(false)}>
                  {id[0].toUpperCase() + id.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero container">
          <div className="hero-text reveal">
            <p className="eyebrow">Hello, I&apos;m <span className="wave">👋</span></p>
            <h2 className="name">{NAME}</h2>
            <h1>WEB DEVELOPMENT <em>ENTHUSIAST</em></h1>
            <p className="lead">A beginner developer from Davao City who loves turning ideas into clean, friendly, and functional websites — learning something new with every project.</p>
            <Typed />
            <div className="hero-actions">
              <a href="#projects" className="btn primary">Explore My Portfolio →</a>
              <div className="socials">
                <a href={GITHUB} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Icon d="M12 .5C5.650.5.500 5.650.5 12c0 5.080 3.290 9.390 7.860 10.910.57.100.78-.250.78-.550v-1.920c-3.200.700-3.870-1.540-3.870-1.540-.520-1.330-1.280-1.690-1.280-1.690-1.040-.710.080-.700.080-.700 1.150.080 1.760 1.190 1.760 1.190 1.030 1.760 2.700 1.250 3.360.960.100-.750.400-1.250.730-1.540-2.560-.290-5.250-1.280-5.250-5.700 0-1.260.450-2.290 1.190-3.100-.120-.290-.520-1.470.110-3.060 0 0 .970-.310 3.170 1.180a11 11 0 0 1 5.780 0c2.200-1.490 3.170-1.180 3.170-1.180.630 1.590.230 2.770.110 3.060.740.810 1.190 1.840 1.190 3.100 0 4.430-2.700 5.400-5.270 5.690.410.360.780 1.060.780 2.140v3.170c0 .310.210.670.790.560A11.510 11.510 0 0 0 23.500 12C23.500 5.650 18.350.5 12 .5z" /></a>
                <a href={FACEBOOK} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Icon d="M13.5 22v-8.5h2.9l.5-3.4h-3.4V8c0-1 .3-1.7 1.7-1.7H17V3.3c-.3 0-1.3-.1-2.5-.1-2.6 0-4.3 1.6-4.3 4.4v2.5H7.3v3.4h2.9V22z" /></a>
                <a href={INSTAGRAM} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Icon d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zM12 7.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 1 1 0-9zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 1 0 0-5zM17.500 5.800a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 1 1 0-2.400z" /></a>
              </div>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-photo">
              <img src={HERO_PHOTO} alt={`Portrait of ${NAME}`} width="450" height="450" />
            </div>
            {CHIPS.map((c, i) => <span key={c} className={`chip c${i + 1}`} aria-hidden="true">{c}</span>)}
          </div>
        </section>

        {/* TOOLS MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...TOOLS, ...TOOLS, ...TOOLS, ...TOOLS].map((t, i) => <span key={i}>{t} <b>✦</b></span>)}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="container">
          <div className="card about reveal">
            <div>
              <img className="about-photo" src={ABOUT_PHOTO} alt={`${NAME} at a coffee shop`} loading="lazy" />
              <p className="eyebrow">About Me</p>
              <h2>Curious, creative, and always learning.</h2>
            </div>
            <div>
              <p>I am a Web Development Enthusiast with a passion for technology, web design, and creating functional and user-friendly websites. I have basic knowledge of programming and web development, including HTML, CSS, Java, and JavaScript. I am always willing to learn new technologies, improve my technical skills, and explore creative ways to solve problems. I enjoy discovering new ideas and turning them into meaningful digital experiences. My goal is to become a skilled web developer, continuously grow in the field of technology, and contribute to creating innovative and useful digital solutions.</p>
              <ul className="facts">
                <li><strong>Based in</strong> Davao City, PH</li>
                <li><strong>Focus</strong> Web design &amp; front-end</li>
                <li><strong>Status</strong> Learning &amp; building</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Skills &amp; Tech Stack</p>
            <h2>My Skills</h2>
            <p className="muted">Continuously learning, improving, and exploring new technologies.</p>
          </div>
          <h3 className="sub reveal">Tools I Use</h3>
          <div className="tags reveal">{TOOLS.map((t) => <span key={t}>{t}</span>)}</div>
          <h3 className="sub reveal">Technical Skills</h3>
          <div className="grid skills-grid">
            {SKILLS.map((s) => (
              <div className="card skill reveal" key={s.name}>
                <h4>{s.name}</h4>
                <span className="level">{s.level}</span>
                <div className="bar"><i style={{ width: s.pct + "%" }} /></div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Selected Work</p>
            <h2>My Projects</h2>
            <p className="muted">Things I&apos;ve designed and built while learning.</p>
          </div>
          <div className="grid projects-grid">
            {PROJECTS.map((p) => (
              <article className="card project reveal" key={p.title}>
                <div className={`thumb ${p.image ? "" : "placeholder"}`}>
                  {p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" /> : <span>{p.placeholder}</span>}
                </div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tags small">{p.tech.map((t, i) => <span key={t + i}>{t}</span>)}</div>
                  <div className="links">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="container">
          <div className="card contact reveal">
            <h2>Let’s Connect and Create Something Amazing.</h2>
            <p className="muted">I’m always open to new opportunities, learning experiences, and creative collaborations. Feel free to reach out if you’d like to connect or work together.</p>
            <ul className="contact-list">
              <li><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><strong>Location</strong><span>Davao City, Philippines</span></li>
              <li><strong>Contact Number</strong><a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></li>
              <li><strong>GitHub</strong><a href={GITHUB} target="_blank" rel="noopener noreferrer">{GITHUB.replace("https://", "")}</a></li>
            </ul>
            <a className="btn primary" href={`mailto:${EMAIL}`}>LET’S CONNECT</a>
          </div>
        </section>
      </main>

      <footer><p>© {new Date().getFullYear()} Web Development Enthusiast Portfolio. Built with Next.js.</p></footer>
    </>
  );
}