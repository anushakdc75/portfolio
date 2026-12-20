import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight, BriefcaseBusiness, Code2, Download, Github,
  GraduationCap, Layers3, Mail, Menu, Moon, Sparkles, Terminal,
  X, MapPin, Trophy, BrainCircuit, Heart
} from "lucide-react";
import { notifyPortfolioVisit } from "./visitor";
import "./App.css";

const projects = [
  { name: "PayCore", type: "Financial infrastructure · Backend", description: "A payment processing and double-entry ledger platform focused on correctness, consistency, and failure handling.", stack: ["Python", "FastAPI", "PostgreSQL", "Testing"], accent: "violet", link: "#contact" },
  { name: "UrbanTwin AI", type: "Smart city · Generative AI", description: "A smart urban planning assistant combining map-based exploration with deterministic simulation and AI-supported workflows.", stack: ["React", "TypeScript", "MapLibre", "Supabase"], accent: "cyan", link: "#contact" },
  { name: "AI Interviewer", type: "Full-stack · AI application", description: "An AI-powered technical interview platform with a modern frontend, API layer, and persistent interview data.", stack: ["React", "Express", "PostgreSQL", "Prisma"], accent: "pink", link: "#contact" },
  { name: "DeepResearch AI", type: "Multi-agent · Research tooling", description: "A multi-agent research platform exploring structured research workflows and orchestration.", stack: ["Python", "LangGraph", "Agents", "LLMs"], accent: "gold", link: "#contact" }
];
const skills = [
  ["Frontend", "React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind"],
  ["Backend", "Python", "FastAPI", "Django", "Node.js", "REST APIs"],
  ["Data & AI", "SQL", "Power BI", "Pandas", "Machine Learning", "LangGraph"],
  ["Tools", "Git", "GitHub", "PostgreSQL", "Supabase", "Prisma"]
];
const destinations = [
  { id: "about", label: "About", icon: GraduationCap, color: "cyan", message: "Curious about the human behind the code?" },
  { id: "skills", label: "Skills", icon: Code2, color: "blue", message: "Let's check out my power-ups!" },
  { id: "projects", label: "Projects", icon: Layers3, color: "violet", message: "Ready to see what I've built?" },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness, color: "pink", message: "Want to see my quests so far?" },
  { id: "contact", label: "Contact", icon: Mail, color: "mint", message: "Shall we make something together?" }
];

function MiniBuddy() {
  const [animationKey, setAnimationKey] = useState(0);
  const [poseFrame, setPoseFrame] = useState(0);
  const [message, setMessage] = useState("");
  const [path, setPath] = useState({
    x: [-180, -180, -180, -180, -180],
    y: [0, 0, 0, 0, 0],
    times: [0, 0.2, 0.42, 0.7, 1]
  });
  const [phase, setPhase] = useState<"hidden" | "climbing" | "sitting">("hidden");

  useEffect(() => {
    let activeTarget: HTMLElement | null = null;
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

    const over = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-buddy]");
      if (!target || event.pointerType === "touch" || target === activeTarget) return;

      activeTarget = target;
      const rect = target.getBoundingClientRect();
      const buddySize = window.innerWidth <= 640 ? 108 : 126;
      const maxX = Math.max(6, window.innerWidth - buddySize - 6);
      const maxY = Math.max(6, window.innerHeight - buddySize + 12);

      // Perch on the right-hand end of the actual hovered control. This keeps
      // the label readable instead of placing her over the middle of the text.
      const endX = clamp(rect.left + rect.width * 0.82 - buddySize * 0.52, 6, maxX);
      // The seated pose's hip/contact point sits about 80% down its transparent canvas.
      const endY = clamp(rect.top - buddySize * 0.8, 6, maxY);
      const edgeX = clamp(rect.left + rect.width * 0.66 - buddySize * 0.52, 6, maxX);
      const startX = clamp(rect.left - buddySize * 0.88, 6, maxX);
      const startY = clamp(rect.top - buddySize * 0.03, 6, maxY);

      setPath({
        x: [startX, edgeX - 10, edgeX + 3, endX - 7, endX],
        y: [startY, rect.top - buddySize * 0.08, endY + buddySize * 0.2, endY + 5, endY],
        times: [0, 0.2, 0.42, 0.7, 1]
      });
      setMessage(target.getAttribute("data-buddy") || "I'll hop over and cheer you on! ✨");
      setAnimationKey((key) => key + 1);
      setPhase("climbing");
    };

    const out = (event: PointerEvent) => {
      if (!activeTarget) return;
      const next = (event.relatedTarget as HTMLElement | null)?.closest?.("[data-buddy]");
      if (next === activeTarget) return;
      activeTarget = null;
      setPhase("hidden");
      setMessage("");
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, []);

  // Frame-by-frame poses: reach, crouch, knee-bent pull-up, then seated perch.
  useEffect(() => {
    if (phase === "climbing") {
      setPoseFrame(0);
      const timers = [
        window.setTimeout(() => setPoseFrame(1), 150),
        window.setTimeout(() => setPoseFrame(2), 380),
        window.setTimeout(() => setPoseFrame(3), 720),
        window.setTimeout(() => setPoseFrame(4), 1120)
      ];
      return () => timers.forEach(window.clearTimeout);
    }
    if (phase === "sitting") setPoseFrame(4);
  }, [phase, animationKey]);

  return (
    <motion.div
      className={`mini-buddy is-${phase}`}
      animate={{
        x: path.x,
        y: path.y,
        opacity: phase === "hidden" ? 0 : 1
      }}
      transition={{
        x: { duration: phase === "climbing" ? 1.45 : 0.1, times: path.times, ease: [0.2, 0.78, 0.22, 1] },
        y: { duration: phase === "climbing" ? 1.45 : 0.1, times: path.times, ease: [0.2, 0.78, 0.22, 1] },
        opacity: { duration: 0.1, ease: "linear" }
      }}
      onAnimationComplete={() => {
        if (phase === "climbing") {
          setPoseFrame(4);
          setPhase("sitting");
        }
      }}
      aria-hidden="true"
    >
      {message && <div className="buddy-bubble" key={animationKey}>{message}</div>}
      <img
        key={`${animationKey}-${poseFrame}`}
        className="mini-buddy-art"
        src={`/images/buddy-pose-${poseFrame}.webp`}
        alt=""
      />
      <div className="buddy-eye-motion" aria-hidden="true">
        <span className="buddy-eye-glint eye-left" />
        <span className="buddy-eye-glint eye-right" />
        <span className="buddy-eye-lid eye-left-lid" />
        <span className="buddy-eye-lid eye-right-lid" />
      </div>
    </motion.div>
  );
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [terminalOutput, setTerminalOutput] = useState("Hey! Try `help`, `about`, `projects` or `contact`.");
  const reduceMotion = useReducedMotion();
  useEffect(() => { void notifyPortfolioVisit(); }, []);

  const runCommand = (value: string) => {
    const cmd = value.trim().toLowerCase();
    const replies: Record<string, string> = {
      help: "Commands: about · skills · projects · experience · contact",
      about: "Anusha K. — CSE (Data Analytics) student, software builder and curious problem solver.",
      skills: "React · TypeScript · Python · FastAPI · SQL · Data Analytics · AI",
      projects: "PayCore · UrbanTwin AI · AI Interviewer · DeepResearch AI",
      experience: "Infosys Data Visualization internship · Hackathons · Independent projects",
      contact: "Email: anusha.ak150@gmail.com"
    };
    setTerminalOutput(replies[cmd] ?? `Command not found: ${cmd || "(empty)"}. Type help to see available commands.`);
    setCommand("");
  };
  const reveal = reduceMotion ? {} : {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.65 }
  };

  return (
    <main>
      <div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="aurora aurora-three" /><div className="stars" />
      <MiniBuddy />
      <header className="topbar">
        <a className="brand" href="#home" data-buddy="Home sweet home! Let's start here 🏡"><Code2 size={23} /> ANUSHA<span>.EXE</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" data-buddy="Back to the beginning? Let's go! 🏠" onClick={() => setMenuOpen(false)}>Home</a>
          {destinations.map((item) => <a key={item.id} href={`#${item.id}`} data-buddy={item.message} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <div className="nav-actions">
          <span className="availability"><i /> Open to opportunities</span>
          <a className="icon-button" href="#contact" data-buddy="A little moonlight, then let's chat? 🌙" aria-label="Contact"><Moon size={18} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" {...reveal}><span className="eyebrow-dot" /> HELLO, WORLD! I'M ANUSHA K. <span>✦</span></motion.div>
          <motion.h1 {...reveal}>Building things<br />that make an<br /><em>impact.</em></motion.h1>
          <motion.p className="hero-intro" {...reveal}>Software engineer in the making, curious builder, and problem solver. I turn complex ideas into thoughtful digital experiences — with a mix of engineering, creativity, and a little bit of game-level curiosity.</motion.p>
          <motion.div className="hero-tags" {...reveal}><span><Code2 size={14} /> Full-stack</span><span><BrainCircuit size={14} /> AI & Data</span><span><Sparkles size={14} /> Creative problem solving</span></motion.div>
          <motion.div className="hero-cta" {...reveal}>
            <a className="button button-primary" href="#projects" data-buddy="Are you excited? Let's start the journey! 🎮">Start the journey <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="mailto:anusha.ak150@gmail.com?subject=Resume%20request" data-buddy="Ask me for my latest resume! 💾"><Download size={16} /> Request resume</a>
          </motion.div>
          <div className="hero-facts"><div><strong>10+</strong><span>Projects & experiments</span></div><div><strong>3+</strong><span>Internship / work streams</span></div><div><strong>5+</strong><span>Hackathons & programs</span></div></div>
        </div>
        <div className="hero-playground">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="hero-avatar"><img className="hero-avatar-art" src="/images/mini-anusha-clean.webp" alt="Anusha’s avatar" /><span className="hero-orbit-star star-one">✦</span><span className="hero-orbit-star star-two">✧</span></div>
          <div className="jump-path" />
          <div className="platforms">{destinations.map((item) => { const Icon = item.icon; return <motion.a key={item.id} href={`#${item.id}`} className={`platform platform-${item.color}`} data-buddy={item.message} whileHover={{ y: -5, scale: 1.03 }} whileTap={{ scale: .96 }}><span className="platform-glow" /><Icon size={20} /><b>{item.label}</b><ArrowUpRight size={14} /></motion.a>; })}</div>
        </div>
      </section>

      <div className="quick-strip section-wrap"><span><GraduationCap /> B.Tech CSE · Data Analytics</span><span><MapPin /> Bengaluru, India</span><span><Sparkles /> Building · Learning · Exploring</span></div>

      <section className="content-section section-wrap" id="about">
        <motion.div className="section-heading" {...reveal}><span>01 / THE HUMAN BEHIND THE CODE</span><h2>A little about <em>me.</em></h2><p>Curiosity is my favourite development tool.</p></motion.div>
        <div className="about-grid">
          <motion.div className="portrait-card glass-card" {...reveal}><div className="portrait-frame"><img src="/images/anusha.webp" alt="Portrait of Anusha K." /></div><div className="portrait-caption"><span>THE BUILDER</span><b>Anusha K.</b><small>Learning in public. Building with purpose.</small></div><span className="portrait-star">✦</span></motion.div>
          <motion.div className="about-copy glass-card" {...reveal}><div className="mini-label"><Sparkles size={15} /> NICE TO MEET YOU</div><h3>Not just writing code.<br /><em>Making ideas real.</em></h3><p>I'm a Computer Science and Engineering student specialising in Data Analytics. I enjoy working across the stack, exploring AI-powered applications, and understanding how reliable software systems are designed.</p><p>From dashboards and data workflows to full-stack products, I like projects that challenge me to learn something new and create something useful.</p><div className="about-details"><span><b>01</b> Curious by default</span><span><b>02</b> Learn by building</span><span><b>03</b> Detail-oriented</span></div></motion.div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills">
        <motion.div className="section-heading" {...reveal}><span>02 / MY TOOLKIT</span><h2>Tools of the <em>trade.</em></h2><p>A growing toolkit for turning ideas into working software.</p></motion.div>
        <div className="skill-grid">{skills.map(([category, ...items], index) => <motion.article className="skill-card glass-card" key={category} {...reveal} whileHover={{ y: -7 }}><div className={`skill-number n${index}`}>0{index + 1}</div><h3>{category}</h3><div className="skill-pills">{items.map((skill) => <span key={skill}>{skill}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="content-section section-wrap" id="projects">
        <motion.div className="section-heading" {...reveal}><span>03 / THINGS I'VE BUILT</span><h2>Ideas, meet <em>execution.</em></h2><p>A selection of projects and experiments. Each one taught me something new.</p></motion.div>
        <div className="project-grid">{projects.map((project, index) => <motion.article className={`project-card glass-card ${project.accent}`} key={project.name} {...reveal} whileHover={{ y: -8 }}><div className="project-top"><span>PROJECT / 0{index + 1}</span><a href={project.link} aria-label={`Ask about ${project.name}`} data-buddy={`Let's talk about ${project.name}! 🚀`}><ArrowUpRight /></a></div><div className="project-symbol">{index === 0 ? "◈" : index === 1 ? "⌘" : index === 2 ? "✳" : "◎"}</div><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="content-section section-wrap" id="experience">
        <motion.div className="section-heading" {...reveal}><span>04 / THE QUEST SO FAR</span><h2>Progress is a <em>journey.</em></h2><p>Every experience adds a new skill to the inventory.</p></motion.div>
        <div className="timeline">
          <motion.div className="timeline-item glass-card" {...reveal}><div className="timeline-icon"><BriefcaseBusiness /></div><div><span className="timeline-meta">INTERNSHIP · DATA VISUALIZATION</span><h3>Infosys Springboard</h3><p>Worked on data visualization and analytics exercises, building dashboards and learning to communicate insights through data.</p></div><span className="timeline-tag">Internship</span></motion.div>
          <motion.div className="timeline-item glass-card" {...reveal}><div className="timeline-icon"><Trophy /></div><div><span className="timeline-meta">HACKATHONS & PROGRAMS</span><h3>Building under a challenge</h3><p>Explored problem-solving, teamwork and rapid prototyping through hackathons and technology programs.</p></div><span className="timeline-tag">Growth</span></motion.div>
          <motion.div className="timeline-item glass-card" {...reveal}><div className="timeline-icon"><GraduationCap /></div><div><span className="timeline-meta">EDUCATION · CLASS OF 2027</span><h3>B.Tech — Computer Science & Engineering</h3><p>Specialisation in Data Analytics. Developing a foundation across software engineering, data and intelligent systems.</p></div><span className="timeline-tag">Education</span></motion.div>
        </div>
      </section>

      <section className="content-section section-wrap terminal-section">
        <motion.div className="section-heading" {...reveal}><span>05 / A LITTLE EASTER EGG</span><h2>Talk to my <em>terminal.</em></h2><p>Try a command. The tiny developer inside says hello.</p></motion.div>
        <motion.div className="terminal glass-card" {...reveal}><div className="terminal-bar"><div className="traffic"><i /><i /><i /></div><span>anusha@portfolio: ~</span><Terminal size={16} /></div><div className="terminal-body"><p className="terminal-welcome">Welcome to Anusha's little corner of the internet.</p><p className="terminal-output">{terminalOutput}</p><form onSubmit={(event) => { event.preventDefault(); runCommand(command); }}><label htmlFor="terminal-command">&gt;</label><input id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} placeholder="type help and press enter..." autoComplete="off" /><button type="submit" data-buddy="Type a command and let's play hacker! ⌨️">Run ↵</button></form></div></motion.div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <motion.div className="contact-card" {...reveal}>
          <div className="contact-orb" /><span className="section-kicker">06 / YOUR MOVE</span>
          <h2>Have a good problem?<br /><em>Let's build the solution.</em></h2>
          <p>I'm open to opportunities, collaborations and conversations about building useful things.</p>
          <div className="contact-actions"><a className="button button-primary" href="mailto:anusha.ak150@gmail.com" data-buddy="Send Anusha a little hello? I'll help! 💌"><Mail size={17} /> Email me</a></div>
          <div className="contact-details"><a href="mailto:anusha.ak150@gmail.com">anusha.ak150@gmail.com</a></div>
          <div className="social-links"><a href="https://github.com/anushakdc75" target="_blank" rel="noreferrer" data-buddy="Let's visit GitHub! 🧑‍💻"><Github /> GitHub</a></div>
          <div className="love-note"><Heart size={13} /> Made with curiosity, caffeine and a tiny sidekick.</div>
        </motion.div>
      </section>
      <footer className="footer section-wrap"><a className="brand" href="#home"><Code2 size={20} /> ANUSHA<span>.EXE</span></a><span>Designed with curiosity and a little bit of magic ✦</span><a href="#home" data-buddy="One more hop to the top! 🐇">Back to top ↑</a></footer>
    </main>
  );
}
export default App;
