import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";

const queryClient = new QueryClient();

type IconProps = { size?: number; strokeWidth?: number };

const impacts = [
  {
    name: "Monolith decomposition",
    detail:
      "Decomposed a legacy monolith into 17 Kafka-based Java microservices and upgraded the shared framework across three services.",
    metric: "+30%",
  },
  {
    name: "Production load balancing",
    detail:
      "Investigated uneven pod utilization, redesigned host allocation logic, and added regression tests for the affected services.",
    metric: "99%",
  },
  {
    name: "Log replay client",
    detail:
      "Built an internal client that reconstructs FIX message flows from persisted metadata and validates request lifecycles against live queues.",
    metric: "-60%",
  },
  {
    name: "JVM memory and GC work",
    detail:
      "Redesigned data structures and purge algorithms for memory-intensive batch processing, then profiled heap use and GC behavior.",
    metric: "-70%",
  },
  {
    name: "Sybase to Oracle migration",
    detail:
      "Rewrote 30+ SQL queries, built failover-aware data access APIs, and moved 40+ scheduled jobs from Python and Shell to Java services.",
    metric: "-60%",
  },
  {
    name: "Messaging and test migration",
    detail:
      "Led a Tibco-to-Solace migration across multiple services, re-architecting message routing and increasing automated test coverage from 4% to 50%.",
    metric: "4→50%",
  },
  {
    name: "Client session security",
    detail:
      "Implemented Stunnel-based TLS communication between internal services and external client systems, securing current client sessions over authenticated tunnels.",
    metric: "TLS",
  },
  {
    name: "EMEA environment pod migration",
    detail:
      "Led and owned the host migration for the EMEA QA and automation environment, coordinating validation, testing, and rollout on the new hosts.",
    metric: "owned",
  },
  {
    name: "Reporting service internship",
    detail:
      "Built a Java, Spring Boot, and Angular reporting service and automated stakeholder report generation with Apache POI.",
    metric: "-40%",
  },
];

const skillGroups = [
  ["Languages", ["Java", "Python", "SQL", "JavaScript", "TypeScript", "C++"]],
  [
    "Architecture",
    [
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Distributed Systems",
      "Event-Driven Architecture",
    ],
  ],
  ["Messaging", ["Kafka", "Solace", "Tibco"]],
  ["Data", ["Oracle", "PostgreSQL", "MySQL", "MongoDB", "Sybase"]],
  [
    "Platform",
    [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git",
      "Maven",
      "Gradle",
      "AWS",
      "Azure",
    ],
  ],
  [
    "Runtime",
    [
      "JVM tuning",
      "Memory profiling",
      "GC optimization",
      "Log4j",
      "Thread-local pooling",
    ],
  ],
  ["Quality", ["JUnit", "Mockito", "Cucumber", "Integration testing"]],
  ["Security & protocol", ["TLS/SSL", "Stunnel", "FIX Protocol"]],
];

function AppMeta() {
  useEffect(() => {
    document.title = "Hetvi Bhansali — Distributed systems engineer";
    const description =
      "Portfolio of Hetvi Bhansali, a software engineer building distributed, event-driven backend systems at Citi.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
    document.documentElement.lang = "en";
  }, []);
  return null;
}

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Header({
  dark,
  onToggleTheme,
}: {
  dark: boolean;
  onToggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const sections = [
        "home",
        "impact",
        "skills",
        "project",
        "about",
        "contact",
      ];
      const current = sections.reduce((nearest, id) => {
        const element = document.getElementById(id);
        if (!element) return nearest;
        return element.getBoundingClientRect().top <= 140 ? id : nearest;
      }, "home");
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    ["impact", "Impact"],
    ["skills", "Skills"],
    ["project", "Project"],
    ["about", "About"],
  ];

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`site-nav ${scrolled ? "scrolled" : ""}`}
      data-testid="site-header"
    >
      <div className="portfolio-container nav-inner">
        <button
          className="brand-mark focus-ring"
          onClick={() => goTo("home")}
          data-testid="button-home"
          aria-label="Return to the top of Hetvi Bhansali's portfolio"
        >
          <span className="brand-glyph" aria-hidden="true">
            HB
          </span>
          <span className="brand-name">Hetvi Bhansali</span>
        </button>
        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map(([id, label]) => (
            <button
              key={id}
              className={`nav-link focus-ring ${active === id ? "active" : ""}`}
              onClick={() => goTo(id)}
              data-testid={`link-nav-${id}`}
            >
              {label}
            </button>
          ))}
          <button
            className="nav-link focus-ring"
            onClick={() => goTo("contact")}
            data-testid="link-nav-contact"
          >
            Contact
          </button>
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle focus-ring"
            onClick={onToggleTheme}
            data-testid="button-theme-toggle"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            title={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            className="menu-toggle focus-ring"
            onClick={() => setMenuOpen((open) => !open)}
            data-testid="button-mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const scrollToImpact = () =>
    document.getElementById("impact")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="home" className="hero" data-testid="section-home">
      <div className="portfolio-container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker reveal" data-testid="status-available">
            <span className="status-dot" aria-hidden="true" />
            <span className="eyebrow">Software engineer · Java backend</span>
          </div>
          <h1
            className="hero-title display-font reveal reveal-delay-1"
            data-testid="text-hero-title"
          >
            <span className="hero-name">Hetvi Bhansali</span>
            <span className="hero-specialty">
              <em>Distributed Systems · Event-Driven Architecture · Java</em>
            </span>
          </h1>
          <p
            className="hero-subtitle reveal reveal-delay-2"
            data-testid="text-hero-summary"
          >
            Backend Software Engineer with 3+ years of experience at Citi
            building distributed, event-driven systems for high-throughput,
            low-latency environments. Experienced in Java, Spring Boot, Kafka,
            Docker, SQL, CI/CD, microservices, API design, database migrations,
            and performance tuning. Delivered a monolith-to-microservices
            migration and multiple infrastructure migrations from design through
            production. Also builds AI-powered developer tools using OpenAI and
            Gemini.
          </p>
          <div className="hero-actions reveal reveal-delay-3">
            <button
              className="button-primary focus-ring"
              onClick={scrollToImpact}
              data-testid="button-see-impact"
            >
              View experience <ArrowDown size={15} />
            </button>
            <a
              className="button-ghost focus-ring"
              href="https://www.linkedin.com/in/hetvibhansali/"
              target="_blank"
              rel="noreferrer"
              data-testid="link-hero-linkedin"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="proof-section section-pad" data-testid="section-proof">
      <div className="portfolio-container">
        <div className="proof-grid">
          <div className="proof-lead reveal">
            <div className="eyebrow">01 / Overview</div>
            <h2 className="proof-title">Selected outcomes.</h2>
          </div>
          <div className="reveal reveal-delay-1">
            <p className="proof-copy" data-testid="text-proof-summary">
              Across my work at Citi and related research, I have contributed to
              system decomposition, messaging and database migrations,
              production reliability, performance tuning, testing, reporting,
              and secure financial communication. These are selected outcomes
              from that work, rather than a single project.
            </p>
            <div className="proof-stats">
              <div className="proof-stat" data-testid="stat-years">
                <span className="proof-value">3+</span>
                <span className="proof-label">
                  years of backend engineering
                </span>
              </div>
              <div className="proof-stat" data-testid="stat-throughput">
                <span className="proof-value">+30%</span>
                <span className="proof-label">system throughput</span>
              </div>
              <div className="proof-stat" data-testid="stat-services">
                <span className="proof-value">17</span>
                <span className="proof-label">Kafka microservices</span>
              </div>
              <div className="proof-stat" data-testid="stat-defects">
                <span className="proof-value">-35%</span>
                <span className="proof-label">production defects</span>
              </div>
              <div className="proof-stat" data-testid="stat-availability">
                <span className="proof-value">99%</span>
                <span className="proof-label">
                  service availability restored
                </span>
              </div>
              <div className="proof-stat" data-testid="stat-validation">
                <span className="proof-value">-60%</span>
                <span className="proof-label">release validation effort</span>
              </div>
              <div className="proof-stat" data-testid="stat-heap">
                <span className="proof-value">-70%</span>
                <span className="proof-label">JVM heap usage</span>
              </div>
              <div className="proof-stat" data-testid="stat-gc">
                <span className="proof-value">-40%</span>
                <span className="proof-label">GC pause time</span>
              </div>
              <div className="proof-stat" data-testid="stat-batch">
                <span className="proof-value">-60%</span>
                <span className="proof-label">batch failure rate</span>
              </div>
              <div className="proof-stat" data-testid="stat-coverage">
                <span className="proof-value">4→50%</span>
                <span className="proof-label">automated test coverage</span>
              </div>
              <div className="proof-stat" data-testid="stat-reporting">
                <span className="proof-value">-40%</span>
                <span className="proof-label">reporting latency</span>
              </div>
              <div className="proof-stat" data-testid="stat-migrations">
                <span className="proof-value">30+</span>
                <span className="proof-label">
                  SQL queries / batch jobs migrated
                </span>
              </div>
              <div className="proof-stat" data-testid="stat-complexity">
                <span className="proof-value">-50%</span>
                <span className="proof-label">
                  non-linear process complexity
                </span>
              </div>
              <div className="proof-stat" data-testid="stat-tls">
                <span className="proof-value">0</span>
                <span className="proof-label">
                  measurable TLS latency overhead
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impact" className="section-pad" data-testid="section-impact">
      <div className="portfolio-container">
        <div className="impact-heading reveal">
          <div>
            <div className="eyebrow">02 / Experience · Citi Corp</div>
            <h2 className="section-title">Recent work.</h2>
          </div>
          <span className="section-index">2022 — present</span>
        </div>
        <div className="impact-list" data-testid="list-impact">
          {impacts.map((impact, index) => (
            <article
              className="impact-row reveal"
              key={impact.name}
              data-testid={`card-impact-${index}`}
            >
              <span className="impact-number">0{index + 1}</span>
              <h3 className="impact-name">{impact.name}</h3>
              <p className="impact-detail">{impact.detail}</p>
              <span className="impact-metric">{impact.metric}</span>
            </article>
          ))}
        </div>
        <div className="impact-context reveal" data-testid="text-citi-context">
          <p>A few examples from my work at Citi.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="skills-section section-pad"
      data-testid="section-skills"
    >
      <div className="portfolio-container">
        <div className="skills-heading reveal">
          <div>
            <div className="eyebrow">03 / Technical skills</div>
            <h2 className="section-title">Technologies I use.</h2>
          </div>
          <span className="section-index">backend, platforms, testing</span>
        </div>
        <div className="skills-grid" data-testid="grid-skills">
          {skillGroups.map(([name, skills], index) => (
            <div
              className="skill-group reveal"
              key={name as string}
              data-testid={`group-skill-${index}`}
            >
              <h3>{name as string}</h3>
              <ul className="skill-list">
                {(skills as string[]).map((skill) => (
                  <li className="skill-chip" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Project() {
  const [open, setOpen] = useState(false);
  return (
    <section id="project" className="section-pad" data-testid="section-project">
      <div className="portfolio-container project-layout">
        <div className="project-intro reveal">
          <div className="eyebrow">04 / Personal project</div>
          <h2 className="section-title">AI-assisted code review.</h2>
          <p>
            A project exploring how context and previous feedback can be used
            during pull request review.
          </p>
        </div>
        <article
          className="project-card reveal reveal-delay-1"
          data-testid="card-project-review-platform"
        >
          <div className="project-topline">
            <span className="project-label">
              Personal project · in progress
            </span>
          </div>
          <h3>
            GitHub pull request
            <br />
            review
            <br />
            <em>platform.</em>
          </h3>
          <p>
            A Java 17 and Spring Boot platform that uses pull request context,
            review memory, and risk scoring to organize feedback.
          </p>
          <div className="project-points">
            <div className="project-point">
              <strong>Contextual review</strong>
              <span>uses the surrounding project context</span>
            </div>
            <div className="project-point">
              <strong>Review memory</strong>
              <span>stores earlier feedback for later reviews</span>
            </div>
            <div className="project-point">
              <strong>PR risk scoring</strong>
              <span>adds a risk signal to each pull request</span>
            </div>
          </div>
          <div className="project-tags">
            {[
              "Java 17",
              "Spring Boot",
              "PostgreSQL",
              "Docker",
              "OpenAI / Gemini APIs",
            ].map((tag) => (
              <span className="project-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <button
            className="project-toggle focus-ring"
            onClick={() => setOpen((value) => !value)}
            data-testid="button-project-details"
            aria-expanded={open}
          >
            {open ? "Hide project notes" : "Read project notes"}{" "}
            <ChevronDown
              size={14}
              style={{ transform: open ? "rotate(180deg)" : undefined }}
            />
          </button>
          <div
            className={`project-details ${open ? "open" : ""}`}
            aria-hidden={!open}
          >
            <p>
              The platform combines GitHub pull request context with
              OpenAI/Gemini APIs, PostgreSQL persistence, and Dockerized
              services.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="education-section section-pad"
      data-testid="section-about"
    >
      <div className="portfolio-container">
        <div className="education-heading reveal">
          <div>
            <div className="eyebrow">05 / Education and background</div>
            <h2 className="section-title">Education and other work.</h2>
          </div>
          <span className="section-index">NIT Trichy</span>
        </div>
        <div className="education-grid">
          <div className="education-card reveal" data-testid="card-education">
            <h3>NIT Trichy</h3>
            <p>B.Tech Chemical Engineering major, Computer Science minor.</p>
            <div className="education-meta">
              Jul 2019 — May 2023 · CGPA 8.32 / 10
            </div>
          </div>
          <div className="education-side reveal reveal-delay-1">
            <div className="side-item" data-testid="item-leadership">
              <h4>Tech Team Head</h4>
              <p>
                Office of International Relations, NIT Trichy
                <br />
                Mar 2022 — Mar 2023
              </p>
            </div>
            <div className="side-item" data-testid="item-spider-r-and-d">
              <h4>Spider R&amp;D · Web Development</h4>
              <p>
                Official programming club, NIT Trichy
                <br />
                Selected through a competitive induction process; part of the
                approximately 70–80-member R&amp;D team.
              </p>
            </div>
            <div className="side-item" data-testid="item-research">
              <h4>Reinforcement Learning research</h4>
              <p>NITT · Dec 2022 — Mar 2023</p>
            </div>
            <div className="side-item" data-testid="item-certification">
              <h4>Microsoft Azure Fundamentals</h4>
              <p>AZ-900 · Jul 2022</p>
            </div>
          </div>
        </div>
        <div className="education-grid" style={{ marginTop: 80 }}>
          <div
            className="education-card reveal"
            data-testid="card-citi-current"
          >
            <h3>SDE2 at Citi Corp</h3>
            <p>
              Distributed, event-driven backend systems and production
              engineering.
            </p>
            <div className="education-meta">Jul 2023 — Present</div>
          </div>
          <div
            className="education-card reveal reveal-delay-1"
            data-testid="card-citi-internship"
          >
            <h3>Technology Analyst / SWE Summer Intern</h3>
            <p>
              Citi Corp · reporting service delivery and backend performance.
            </p>
            <div className="education-meta">May 2022 — Jul 2022</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const year = new Date().getFullYear();
  return (
    <footer
      id="contact"
      className="contact-section"
      data-testid="section-contact"
    >
      <div className="portfolio-container">
        <div className="contact-grid">
          <div className="reveal">
            <div className="eyebrow">06 / Contact</div>
            <h2 className="contact-title">
              Get in
              <br />
              <em>touch.</em>
            </h2>
          </div>
          <p className="contact-copy reveal reveal-delay-1">
            If you&apos;d like to discuss backend systems, engineering work, or
            a potential collaboration, you can reach me here.
          </p>
        </div>
        <div className="contact-links reveal" data-testid="list-contact-links">
          <a
            className="contact-link focus-ring"
            href="mailto:bhansalihetvi55@gmail.com"
            data-testid="link-email"
          >
            <span className="contact-link-label">
              <Mail size={16} /> bhansalihetvi55@gmail.com
            </span>
            <ArrowUpRight size={16} />
          </a>
          <a
            className="contact-link focus-ring"
            href="tel:9328868317"
            data-testid="link-phone"
          >
            <span className="contact-link-label">
              <Phone size={16} /> 9328868317
            </span>
            <ArrowUpRight size={16} />
          </a>
          <a
            className="contact-link focus-ring"
            href="https://www.linkedin.com/in/hetvibhansali/"
            target="_blank"
            rel="noreferrer"
            data-testid="link-linkedin"
          >
            <span className="contact-link-label">
              <Linkedin size={16} /> linkedin.com/in/hetvibhansali
            </span>
            <ArrowUpRight size={16} />
          </a>
          <a
            className="contact-link focus-ring"
            href="https://github.com/hetvi955"
            target="_blank"
            rel="noreferrer"
            data-testid="link-github"
          >
            <span className="contact-link-label">
              <Github size={16} /> github.com/hetvi955
            </span>
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-line">
          <span>© {year} Hetvi Bhansali</span>
          <a
            className="back-top focus-ring"
            href="#home"
            data-testid="link-back-to-top"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("hetvi-theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("hetvi-theme", dark ? "dark" : "light");
  }, [dark]);

  useReveal();
  return (
    <div className="portfolio-shell" data-testid="portfolio-page">
      <AppMeta />
      <Header dark={dark} onToggleTheme={() => setDark((value) => !value)} />
      <main>
        <Hero />
        <Proof />
        <Impact />
        <Skills />
        <Project />
        <About />
      </main>
      <Contact />
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
