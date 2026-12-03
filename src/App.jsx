import { useEffect, useState } from "react";
import { profile, navLinks, skills, projects, journey } from "./data";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const btn =
  "inline-flex items-center gap-2 px-6 py-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2";
const primary = `${btn} bg-fg text-bg hover:opacity-90`;

/* ---------- Navbar ---------- */
function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <nav className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#home" className="flex items-center gap-3 font-bold">
          <span className="grid h-8 w-8 place-items-center bg-fg text-xs text-bg">
            OB
          </span>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
          {navLinks.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-fg">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className={`${primary} hidden md:inline-flex`}>
            Let's Talk →
          </a>
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="grid h-9 w-9 place-items-center text-lg"
          >
            {dark ? "☀" : "☾"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center text-xl md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-5 py-4 md:hidden">
          {navLinks.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-muted"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section
      id="home"
      className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2`}
    >
      <div>
        <p className="mb-6 flex items-center gap-3 text-xs font-bold tracking-widest">
          <span className="h-px w-8 bg-fg" /> HELLO, I'M{" "}
          {profile.name.toUpperCase()}
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Turning ideas into{" "}
          <em className="font-serif text-[1.15em] font-normal">thoughtful</em>{" "}
          digital experiences.
        </h1>
        <p className="mt-6 max-w-lg font-light leading-relaxed text-muted">
          I am a software developer exploring the intersection of frontend
          experiences and backend engineering, building functional and intuitive
          digital solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#projects" className={primary}>
            Explore My Work →
          </a>
          <a
            href="#contact"
            className="border-b border-fg pb-1 text-sm font-bold"
          >
            Get In Touch →
          </a>
        </div>
        <dl className="mt-12 flex gap-10 text-sm">
          <div>
            <dt className="text-xs text-muted">Based in</dt>
            <dd className="font-bold">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Focus</dt>
            <dd className="font-bold">{profile.focus}</dd>
          </div>
        </dl>
      </div>

      {/* Decorative card: a pretend code editor. */}
      <div
        className="grid-bg relative flex min-h-80 items-center justify-center overflow-hidden p-6 sm:min-h-96"
        aria-hidden="true"
      >
        <div className="absolute -right-10 bottom-[-3rem] h-56 w-40 rotate-12 bg-deep" />
        <div className="absolute left-8 top-8 h-24 w-28 bg-yellow-100/70 [clip-path:polygon(50%_0,100%_40%,80%_100%,20%_100%,0_40%)]" />
        <pre className="relative w-full max-w-xs bg-card p-5 font-mono text-xs leading-6 shadow-sm">
          {`const curiosity = true;
          function buildIdea() {
           return 'thoughtful';
        }`}
        </pre>
      </div>
    </section>
  );
}

/* ---------- Shared section heading ---------- */
function Heading({ label, title, text, light }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p
        className={`mb-4 flex items-center gap-3 text-xs font-bold tracking-widest ${light ? "text-white" : ""}`}
      >
        <span className="h-px w-8 bg-current" /> {label}
      </p>
      <h2
        className={`text-3xl font-bold sm:text-5xl ${light ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 font-light ${light ? "text-white/80" : "text-muted"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className={`${wrap} py-16 md:py-24`}>
      <Heading label="ABOUT ME" title="A little about me." />
      <div className="grid gap-8 font-light leading-relaxed text-muted md:grid-cols-2">
        <p>
          I came into tech from a science background, which taught me to be
          careful, test my assumptions and care about getting details right. I
          bring the same habits to code.
        </p>
        <p>
          I enjoy building interfaces people can actually use, and I'm growing
          on the backend side with C# and Python so I can follow an idea from
          the screen all the way to the database.
        </p>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  return (
    <section id="skills" className="bg-deep py-16 text-white md:py-24">
      <div className={wrap}>
        <Heading
          light
          label="SKILLS"
          title="Tools I'm building with."
          text="A focused and evolving toolkit for bringing ideas from interface to application logic."
        />
        <div className="grid border-t border-white/20 md:grid-cols-3">
          {skills.map((s, i) => (
            <article
              key={s.title}
              className={`py-8 md:px-8 md:first:pl-0 ${i > 0 ? "border-t border-white/20 md:border-l md:border-t-0" : ""}`}
            >
              <h3 className="mb-3 text-2xl font-medium">{s.title}</h3>
              <p className="mb-6 text-sm font-light text-white/80">{s.text}</p>
              <ul className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-white/30 px-3 py-1 text-xs"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */
function Projects() {
  const filters = ["All", "Frontend", "Backend", "Full Stack"];
  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <section id="projects" className={`${wrap} py-16 md:py-24`}>
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold sm:text-5xl">Selected Work</h2>
          <p className="mt-4 font-light text-muted">
            A collection of things I have built, explored and learned from.
          </p>
        </div>
        <div role="tablist" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={`border-b-2 pb-1 ${active === f ? "border-fg font-bold" : "border-transparent text-muted"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <article
            key={p.title}
            className="flex flex-col border border-line bg-card"
          >
            <div className="grid-bg flex h-44 items-center justify-center text-xs font-bold tracking-widest text-muted">
              {p.type.toUpperCase()}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm font-light text-muted">
                {p.text}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-3 text-xs text-muted">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="flex gap-4 text-sm font-bold">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-fg"
                    >
                      Live site ↗
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-fg"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Journey ---------- */
function Journey() {
  return (
    <section className="bg-tint py-16 md:py-24">
      <div className={wrap}>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-widest">
              <span className="h-px w-8 bg-fg" /> THE JOURNEY
            </p>
            <h2 className="text-3xl font-bold sm:text-5xl">
              Always Learning.
              <br />
              Always Building.
            </h2>
          </div>
          <p className="max-w-xs font-light text-muted">
            A living record of progress, not a finish line.
          </p>
        </div>
        <ol className="border-l border-fg pl-6">
          {journey.map((j) => (
            <li key={j.title} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[1.85rem] top-1.5 h-2.5 w-2.5 bg-fg" />
              <h3 className="font-bold">{j.title}</h3>
              <p className="text-sm font-light text-muted">{j.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 font-serif text-lg italic text-muted">
          Future projects, milestones and certifications will be added here as
          the journey grows.
        </p>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mljnrdpp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full border-b border-line bg-transparent py-3 text-sm outline-none placeholder:text-muted/60 focus:border-fg";
  const label = "text-xs font-bold tracking-widest";

  return (
    <section
      id="contact"
      className={`${wrap} grid gap-12 py-16 md:py-24 lg:grid-cols-2`}
    >
      <div>
        <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-widest">
          <span className="h-px w-8 bg-fg" /> LET'S CONNECT
        </p>
        <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
          Let's create something{" "}
          <em className="font-serif text-[1.15em] font-normal">meaningful.</em>
        </h2>
        <p className="mt-6 font-light text-muted">
          Prefer email? Write to{" "}
          <a
            href={`mailto:${profile.email}`}
            className="border-b border-fg font-bold text-fg"
          >
            {profile.email}
          </a>
        </p>
      </div>

      <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className={label}>YOUR NAME</span>
          <input
            required
            name="name"
            value={form.name}
            onChange={update}
            placeholder="Your name"
            className={field}
          />
        </label>

        <label className="grid gap-1">
          <span className={label}>EMAIL ADDRESS</span>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            placeholder="youremail@gmail.com"
            className={field}
          />
        </label>

        <label className="grid gap-1 sm:col-span-2">
          <span className={label}>SUBJECT</span>
          <input
            required
            name="subject"
            value={form.subject}
            onChange={update}
            placeholder="What is this about?"
            className={field}
          />
        </label>

        <label className="grid gap-1 sm:col-span-2">
          <span className={label}>YOUR MESSAGE</span>
          <textarea
            required
            rows="4"
            name="message"
            value={form.message}
            onChange={update}
            placeholder="Tell me a little about what you have in mind..."
            className={field}
          />
        </label>

        <button
          type="submit"
          disabled={status === "sending"}
          className={`${primary} justify-self-start sm:col-span-2 disabled:opacity-60`}
        >
          {status === "sending" ? "Sending..." : "Send Message →"}
        </button>

        <p role="status" className="text-sm sm:col-span-2">
          {status === "sent" && "Thank you, your message has been sent. I will get back to you as soon as possible."}
          {status === "error" &&
            "Something went wrong. Please try again or email me directly."}
        </p>
      </form>
    </section>
  );
}

/* ---------- Footer + App ---------- */
function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div
        className={`${wrap} flex flex-col justify-between gap-2 sm:flex-row`}
      >
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and
          Tailwind CSS.
        </p>
        <a href="#home" className="hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      <Navbar dark={dark} setDark={setDark} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
