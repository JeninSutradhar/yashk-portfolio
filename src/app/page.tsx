import Reveal from "@/components/Reveal";
import Hyperspeed from "@/components/Hyperspeed";
import ElectricBorder from "@/components/ElectricBorder";
import FlowingMenu from "@/components/FlowingMenu";

export default function Home() {
  return (
    <main className="font-sans">
      {/* Hero with Hyperspeed background */}
      <section className="full-bleed" style={{position: "relative", minHeight: "calc(100vh - 120px)", display: "grid", placeItems: "center"}}>
        <Hyperspeed effectOptions={{
          colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0xffffff,
            brokenLines: 0xffffff,
            leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
            rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
            sticks: 0x03b3c3,
          }
        }} />
        <div className="container" style={{position: "relative", textAlign: "left"}}>
          <h1 className="display-hero" style={{marginBottom: "12px", maxWidth: "16ch"}}>Yash Kulkarni</h1>
          <p className="lead" style={{marginBottom: "24px", maxWidth: "60ch"}}>Cybersecurity lead & creative developer. Brutalist, fast, resilient.</p>
          <div style={{display: "flex", gap: "12px"}}>
            <a className="brut-button brut-button--accent btn-hero" href="#work">
              <span>View Work</span>
              <span className="btn-arrow" style={{marginLeft: 8}}>→</span>
            </a>
            <a className="brut-button brut-button--ghost btn-hero" href="#contact">
              <span>Contact</span>
              <span className="btn-arrow" style={{marginLeft: 8}}>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <div className="section-title">Highlights</div>
          <div className="brut-border panel" style={{display: "flex", flexWrap: "wrap", gap: "8px", padding: "16px"}}>
            <span className="brut-chip">CEO — PurpleRain TechSafe</span>
            <span className="brut-chip">OSINT — Trace Labs</span>
            <span className="brut-chip">Co‑Founder — CodeQuestt/HackSkye</span>
            <span className="brut-chip">Security Tooling (Python)</span>
            <span className="brut-chip">Next.js · Linux · Three.js</span>
          </div>
        </div>
      </section>

      {/* About — rich content */}
      <section className="section">
        <div className="container">
          <div className="section-title"><a id="about" />About</div>
          <div className="brut-border panel" style={{display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: "0px"}}>
          <div style={{padding: "28px", borderRight: "1px solid var(--color-border)"}}>
            <h2 style={{fontSize: "28px", marginBottom: "12px"}}>About</h2>
            <p className="lead" style={{marginBottom: "16px"}}>I design and build security tooling and modern web experiences. My focus is reliability, clarity and speed—whether that’s automating OSINT workflows or shipping resilient Next.js apps.</p>
            <div style={{display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px"}}>
              <div className="brut-border" style={{padding: "16px"}}>
                <div className="kpi">5+ yrs</div>
                <div className="muted">in security & dev</div>
              </div>
              <div className="brut-border" style={{padding: "16px"}}>
                <div className="kpi">4</div>
                <div className="muted">active OSS tools</div>
              </div>
              <div className="brut-border" style={{padding: "16px"}}>
                <div className="kpi">2k+</div>
                <div className="muted">hackathon attendees</div>
              </div>
            </div>
          </div>
          <div style={{padding: "24px", borderRight: "1px solid var(--color-border)"}}>
            <h3 style={{fontSize: "18px", marginBottom: "8px"}}>Expertise</h3>
            <ul style={{display: "grid", gap: "8px", color: "var(--color-muted)"}}>
              <li>Offensive security · OSINT</li>
              <li>Security tooling in Python</li>
              <li>Next.js apps · UI/UX systems</li>
              <li>Linux infra & automation</li>
            </ul>
          </div>
          <div style={{padding: "24px"}}>
            <h3 style={{fontSize: "18px", marginBottom: "8px"}}>Experience</h3>
            <div style={{display: "grid", gap: "6px", color: "var(--color-muted)", fontSize: "14px"}}>
              <div className="brut-border" style={{padding: "12px"}}>CEO — PurpleRain TechSafe</div>
              <div className="brut-border" style={{padding: "12px"}}>Co‑Founder — CodeQuestt/HackSkye</div>
              <div className="brut-border" style={{padding: "12px"}}>Volunteer — Trace Labs (OSINT)</div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-title">Experience</div>
          <div className="brut-border panel" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0px"}}>
            <div style={{padding: "16px", borderRight: "1px solid var(--color-border)"}}>
              <div style={{ height: "420px", position: "relative" }}>
                <FlowingMenu
                  items={[
                    { link: "#", text: "PurpleRain", image: "https://picsum.photos/600/400?random=11" },
                    { link: "#", text: "HackSkye", image: "https://picsum.photos/600/400?random=12" },
                    { link: "#", text: "Maximally", image: "https://picsum.photos/600/400?random=13" },
                    { link: "#", text: "Trace Labs", image: "https://picsum.photos/600/400?random=14" }
                  ]}
                />
              </div>
            </div>
            <div>
              <div className="brut-border" style={{display: "grid", gridTemplateColumns: "1fr", gap: "0px"}}>
                <TimelineRow title="CEO & Founder — PurpleRain TechSafe" meta="Jan 2025 – Present · India / Germany / Los Angeles · Cybersecurity for SMEs" />
                <TimelineRow title="Founder & CEO — Cyphersec (subsidiary)" meta="Jan 2025 – Present · India" />
                <TimelineRow title="Co‑Founder & CEO — HackSkye / CodeQuestt" meta="May 2025 – Present · Bengaluru · 2k+ attendees" />
                <TimelineRow title="CFO → FP&A Director → Sponsorship Director — Maximally" meta="Feb 2025 – Jun 2025 · Chandigarh · Finance & partnerships" />
                <TimelineRow title="Volunteer — Trace Labs (OSINT)" meta="Jan 2023 – Dec 2024 · Remote · Investigations & CTFs" />
                <TimelineRow title="Freelance — Zimmer Biomet (Web UI/UX)" meta="Jul 2024 · Linux admin & web" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section">
        <div className="container">
          <div className="section-title">Case Studies</div>
          <div className="brut-border panel" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0px"}}>
            <div style={{padding: "24px", borderRight: "1px solid var(--color-border)"}}>
              <h3 style={{fontSize: "20px", marginBottom: "8px"}}>Waymap — Web Vulnerability Scanner</h3>
              <p className="lead">Fast Python CLI for payload‑based testing. Designed for focused penetration workflows with clear output.</p>
              <ul style={{marginTop: "12px", color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>Modular payload engine · report‑ready logs</li>
                <li>Optimized scanning paths · configurable depth</li>
                <li>Built for Linux terminals; scriptable</li>
              </ul>
              <div style={{marginTop: "12px"}}>
                <a className="brut-button" href="https://github.com/0day-Yash/waymap" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
            <div style={{padding: "24px"}}>
              <h3 style={{fontSize: "20px", marginBottom: "8px"}}>IoT Security Toolkit</h3>
              <p className="lead">A practical set of tools for IoT reconnaissance, scanning, and exploitation experiments.</p>
              <ul style={{marginTop: "12px", color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>Device discovery · firmware analysis helpers</li>
                <li>Raspberry Pi compatible · Bash/Python mix</li>
                <li>Reusable modules for workshops/CTFs</li>
              </ul>
              <div style={{marginTop: "12px"}}>
                <a className="brut-button" href="https://github.com/0day-Yash/IOT-Security-Toolkit" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

             {/* Work Grid */}
            <section className="section">
        <div className="container">
          <div className="section-title"><a id="work" />Selected Work</div>
          <div className="brut-border" style={{display: "grid", gridTemplateColumns: "1fr", gap: "0px"}}>
            <ProjectRow title="Waymap — Web Vulnerability Scanner" meta="Python · CLI · Security"/>
            <ProjectRow title="Vuln‑Scanner" meta="Python · Reporting"/>
            <ProjectRow title="Racist‑O‑Meter" meta="NLP · Moderation"/>
            <ProjectRow title="IoT Security Toolkit" meta="Linux · Bash · Raspberry Pi"/>
          </div>
        </div>
      </section>

      {/* Services / Engagement */}
      <section className="section">
        <div className="container">
          <div className="section-title">Services</div>
          <div className="brut-border panel" style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0px"}}>
            <div style={{padding: "24px", borderRight: "1px solid var(--color-border)"}}>
              <h3 style={{fontSize: "18px", marginBottom: "8px"}}>Security & OSINT</h3>
              <ul style={{color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>VAPT for web apps/APIs</li>
                <li>OSINT investigations & playbooks</li>
                <li>Security reviews & hardening</li>
              </ul>
            </div>
            <div style={{padding: "24px", borderRight: "1px solid var(--color-border)"}}>
              <h3 style={{fontSize: "18px", marginBottom: "8px"}}>Tooling & Automation</h3>
              <ul style={{color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>Python CLIs & data pipelines</li>
                <li>Scrapers · reports · dashboards</li>
                <li>CI/cron jobs on Linux</li>
              </ul>
            </div>
            <div style={{padding: "24px"}}>
              <h3 style={{fontSize: "18px", marginBottom: "8px"}}>Web Engineering</h3>
              <ul style={{color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>Next.js apps & performance</li>
                <li>Design systems · brutalist UI</li>
                <li>Creative dev (Three.js)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="section">
        <div className="container">
          <div className="section-title">Recognition</div>
          <div className="brut-border panel" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0px"}}>
            <div style={{padding: "24px", borderRight: "1px solid var(--color-border)"}}>
              <ul style={{color: "var(--color-muted)", display: "grid", gap: "6px"}}>
                <li>IIT Delhi — Ethical Hacking invite</li>
                <li>1st — C.O.D.E Hack 2023</li>
                <li>4th — ATL All‑India Robotics Championship</li>
              </ul>
            </div>
            <div style={{padding: "24px"}}>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                <span className="brut-chip">Python</span>
                <span className="brut-chip">Linux</span>
                <span className="brut-chip">Next.js</span>
                <span className="brut-chip">OSINT</span>
                <span className="brut-chip">Three.js</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container">
          <div className="section-title"><a id="contact" />Contact</div>
          <ElectricBorder color="#7df9ff" speed={0.5} chaos={0.5} thickness={1} style={{ borderRadius: 16 }}>
            <div className="panel" style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px", borderRadius: 16}}>
              <div>
                <h2 style={{fontSize: "24px", marginBottom: "6px"}}>Let’s build something resilient.</h2>
                <p className="lead" style={{ margin: "6px 0 0", opacity: 0.8 }}>Available for collaborations and select engagements.</p>
              </div>
              <a className="brut-button brut-button--accent" href="mailto:hello@yashk.dev">Email me</a>
            </div>
          </ElectricBorder>
        </div>
      </section>
      </main>
  );
}

function ProjectRow({ title, meta }: { title: string; meta: string }) {
  return (
    <a href="#" className="brut-row" style={{display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", padding: "20px 24px", borderBottom: "1px solid var(--color-border)", textDecoration: "none", color: "inherit"}}>
      <div style={{fontSize: "18px"}}>{title}</div>
      <div style={{color: "var(--color-muted)", fontSize: "14px"}}>{meta}</div>
    </a>
  );
}

function TimelineRow({ title, meta }: { title: string; meta: string }) {
  return (
    <div style={{display: "grid", gridTemplateColumns: "1fr", padding: "16px 24px", borderBottom: "1px solid var(--color-border)"}}>
      <div style={{fontSize: "16px"}}>{title}</div>
      <div style={{color: "var(--color-muted)", fontSize: "13px", marginTop: "4px"}}>{meta}</div>
    </div>
  );
}
