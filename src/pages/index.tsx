import Container from "@/components/Container";
import { useEffect, useRef, useState } from "react";
import styles from "@/styles/Home.module.css";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Quote,
} from "lucide-react";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import VanillaTilt from "vanilla-tilt";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { EMAIL } from "@/components/Footer";

/* ---------------------------------------------------------------- */
/*  Content. Edit text here.                                        */
/* ---------------------------------------------------------------- */

const LINKS = {
  email: `mailto:${EMAIL}`,
  linkedin: "https://www.linkedin.com/in/neal-manocha/",
  github: "https://github.com/nealmanocha",
  resume: "/Neal_Manocha_Resume.pdf",
};

const stats = [
  { value: 4, prefix: "", suffix: "", label: "Internships across healthcare, aerospace, EVs, and fintech" },
  { value: 430, prefix: "~$", suffix: "M", label: "Of spend given real-time visibility at Tesla" },
  { value: 15, prefix: "$", suffix: "M", label: "In cost-saving opportunities identified at Tesla" },
];

const lookingFor = [
  "Product management (APM and rotational PM programs)",
  "Business operations and strategy",
  "Supply chain and operations leadership programs",
  "AI-enabled operations and transformation",
  "Consulting",
];

const experience = [
  {
    company: "Emory University and Healthcare",
    role: "Product Manager Intern",
    location: "Atlanta, GA",
    dates: "May 2026 to Aug 2026",
    points: [
      "Owned end-to-end implementation of Emory's P-Card system, turning competing finance, supply chain, and IT needs into a prioritized roadmap and aligning three departments on scope and timeline.",
      "Defined success metrics and rollout strategy for 20+ cardholders, reducing manual reconciliation time by 60% and cutting average cycle time from request to card issuance by 40%.",
      "Ran agentic AI workflows on Emory's HIPAA-approved AI platform to manage scrum work and to build and monitor SQL queries and scripts.",
      "Migrated data from PeopleSoft and Microsoft SQL Server into the new P-Card platform and integrated the legacy and new systems.",
    ],
  },
  {
    company: "SpaceX",
    role: "Systems Engineering and Analytics Intern",
    location: "Hawthorne, CA",
    dates: "May 2025 to Aug 2025",
    points: [
      "Built a machine learning model to flag part shortages and integrated it into existing dashboards, giving procurement, production, and supply chain engineers real-time visibility.",
      "Ran stakeholder interviews to learn colleagues' needs, then built Python/SQL pipelines that cut manual data prep 30%.",
      "Standardized ERP data with supply chain and ops leadership, defining KPIs that improved inventory tracking and cut query runtime 40%.",
    ],
  },
  {
    company: "Tesla",
    role: "Global Supply Chain Strategy and Analytics Intern",
    location: "Austin, TX",
    dates: "Aug 2024 to Dec 2024",
    points: [
      "Partnered with procurement and operations to analyze supply chain and financial data, identifying and prioritizing $15M in cost-saving opportunities across competing initiatives.",
      "Defined requirements and led rollout of real-time dashboards giving stakeholders across multiple sites visibility into ~$430M of spend.",
      "Diagnosed recurring procurement workflow inefficiencies, then automated key process changes, cutting cycle time 20%.",
    ],
  },
  {
    company: "InComm Payments",
    role: "Database and Automation Engineering Intern",
    location: "Atlanta, GA",
    dates: "Jun 2023 to Aug 2023",
    points: [
      "Improved reliability and throughput of payment transaction workflows across SQL Server databases, reducing gift card instantiation time by 30%.",
      "Automated balance updates and account validation checks, eliminating 10+ hours per week of manual work.",
      "Built and deployed containerized microservices with Docker and CI/CD pipelines for scalable transaction processing.",
    ],
  },
];

const projects = [
  {
    title: "NBA Win Probability Pipeline",
    status: "Complete",
    description:
      "An end-to-end system that ingests NBA game data into SQLite, engineers features, trains a logistic regression model, and serves predictions through a FastAPI API with a 60-second Redis cache. Everything runs in Docker.",
    highlight:
      "Built to learn system design by making real tradeoffs at each layer. Caught a label leak that produced 100% accuracy and documented the model's limits plainly.",
    stack: ["Python", "scikit-learn", "SQLite", "FastAPI", "Redis", "Docker"],
    href: "https://github.com/nealmanocha/nba-win-probability",
  },
  {
    title: "GT Lineup Lab",
    status: "VIP team project, in progress",
    description:
      "A basketball analytics platform built with the Georgia Tech Men's Basketball coaching staff through the Sports Performance Intelligence Platforms VIP. It turns play-by-play into possession-level five-man lineups, separates lineup fit from individual talent with a ridge-regression synergy rating, and tracks how transfers and freshmen adapt.",
    highlight:
      "Also scores lineups that have never played together against an opponent's style, with adjustable weights for coaches.",
    stack: ["Python", "Ridge regression", "SQLite", "FastAPI", "Plotly"],
    href: "https://github.com/nealmanocha/gt-lineup-tracker",
  },
  {
    title: "Family Reimbursement Tracker",
    status: "In progress",
    description:
      "A Home Screen web app for my family. My sister and I log purchases our dad agreed to cover, he marks each one paid or declined, and everyone gets notified.",
    highlight:
      "Built layer by layer to learn how a real product fits together. The database and FastAPI backend, with login and role checks, are done; the frontend is next.",
    stack: ["Python", "FastAPI", "Supabase", "Postgres"],
    href: "https://github.com/nealmanocha/reimbursement-tracker",
  },
];

const leadership = [
  {
    title: "President",
    org: "Undergraduate Operations Management Society (UOMS)",
    dates: "Aug 2025 to May 2026",
    points: [
      "Led a student organization focused on operations and supply chain careers, setting the semester agenda and managing an executive board of officers.",
      "Organized speaker events and info sessions with operations and consulting leaders from companies such as Delta, Home Depot, Deloitte, and Bain & Company.",
      "Partnered with the Supply Chain and Logistics Organization (SCLO) and the ISyE department to bring a Yellow Belt certification program to members, with 30+ students certified, including myself.",
      "Built relationships with Atlanta-area companies to create recruiting and networking pipelines for members.",
    ],
  },
  {
    title: "S2C Pathway Leader",
    org: "Georgia Tech, Second Year to Career Success",
    dates: "Aug 2026 to present",
    points: [
      "Help second-year students turn career interests into concrete plans, mapping out the classes, experiences, and skills that lead to the roles they want.",
      "Work one-on-one with students to build roadmaps with clear next steps, from finding internships to preparing for recruiting.",
    ],
  },
  {
    title: "Transfer Student Mentor",
    org: "Georgia Tech, Transfer2Tech Program",
    dates: "Aug 2025 to present",
    points: [
      "Mentor two to three transfer students each semester as they settle into Georgia Tech.",
      "Help them find and take advantage of GT opportunities, from student organizations and research to career resources and recruiting.",
    ],
  },
  {
    title: "Machine Learning Researcher",
    org: "Georgia Tech VIP Program",
    dates: "Aug 2025 to Dec 2026",
    points: [
      "Better Place Drones VIP (Fall 2025, Spring 2026): Autonomy and Controls Engineering subteam; competed in the XPRIZE Wildfire Competition.",
      "Sports Performance Intelligence Platforms VIP (Fall 2026): worked directly with Georgia Tech Men's Basketball coaching staff.",
    ],
  },
  {
    title: "Software Engineer",
    org: "HyTech Racing at Georgia Tech",
    dates: "Aug 2025 to May 2026",
    points: ["Data Operations and Finance/Outreach subteams."],
  },
  {
    title: "Professional Development Chair",
    org: "Beta Theta Pi, Gamma Eta Chapter",
    dates: "Apr 2025 to Apr 2026",
    points: [
      "Helped members with resume reviews, interview prep, and job applications, and promoted job opportunities.",
      "Led one-on-one mentorship sessions to assess career goals and build development plans.",
    ],
  },
  {
    title: "Technology Chair",
    org: "Beta Theta Pi, Gamma Eta Chapter",
    dates: "Jan 2024 to Apr 2024",
    points: [
      "Upgraded the fraternity house's ethernet setup, managed the security system, and updated the website.",
    ],
  },
  {
    title: "Co-Founder and Tutor",
    org: "Neal&Ryan SAT Prep",
    dates: "Aug 2023 to Dec 2023",
    points: [
      "Co-founded a nonprofit SAT prep program that gives low-income students access to volunteer tutoring from past high-scoring SAT takers.",
      "Tutored 10 students in both math sections.",
    ],
  },
  {
    title: "Radio Host",
    org: "WREK Radio 91.1 FM, Georgia Tech Student Radio",
    dates: "Jan 2025 to May 2025",
    points: ["Hosted broadcasts on 91.1 FM, handling audio production, live shows, and station operations."],
  },
  {
    title: "Lean Six Sigma Yellow Belt",
    org: "Certification",
    dates: "",
    points: [],
  },
];

const recommendation = {
  quote: [
    "Over the course of a few workdays, Neal demonstrated his problem-solving skills by developing a straightforward yet effective solution that resolved the issue.",
    "I highly recommend Neal for any team. He collaborates effectively, tackles complex problems with a clear vision for solutions, and consistently works with a strong sense of urgency.",
  ],
  name: "Bill Butler",
  role: "Analytics Manager, Tesla (now at Google)",
  href: "https://www.linkedin.com/in/williamcbutler/",
};

const skills = [
  {
    group: "Product and strategy",
    items: [
      "Product roadmapping",
      "Prioritization",
      "Requirements gathering",
      "KPI definition",
      "Process improvement",
      "Cost analysis",
      "Stakeholder management",
      "Agile (Scrum)",
    ],
  },
  {
    group: "Systems and analytics",
    items: [
      "AI agents and workflows",
      "Workflow automation",
      "Machine learning",
      "Data pipelines",
      "Dashboarding",
      "Supply chain analytics",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "SQL", "R", "Java", "C++", "JavaScript", "TypeScript", "C#", "VBA", "DAX"],
  },
  {
    group: "Tools",
    items: [
      "Power BI",
      "SQL Server",
      "Snowflake",
      "Databricks",
      "PeopleSoft",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Jira",
      "Azure DevOps",
      "Docker",
      "Jenkins",
      "AWS",
    ],
  },
];

/* ---------------------------------------------------------------- */
/*  Animation helpers                                               */
/* ---------------------------------------------------------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({
  children,
  i = 0,
  className,
}: {
  children: React.ReactNode;
  i?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={i}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({
  value,
  prefix,
  suffix,
}: {
  value: number;
  prefix: string;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-gradient clash-grotesk text-sm font-semibold uppercase tracking-[0.2em]">
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- */
/*  Page                                                            */
/* ---------------------------------------------------------------- */

export default function Home() {
  const refScrollContainer = useRef(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // experience timeline line that fills as you scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // smooth scroll + active nav link
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    async function getLocomotive() {
      const Locomotive = (await import("locomotive-scroll")).default;
      new Locomotive({
        el: refScrollContainer.current ?? new HTMLElement(),
        smooth: true,
      });
    }

    function handleScroll() {
      let current = "";
      setIsScrolled(window.scrollY > 0);

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 250) {
          current = section.getAttribute("id") ?? "";
        }
      });

      navLinks.forEach((li) => {
        li.classList.remove("nav-active");
        if (li.getAttribute("href") === `#${current}`) {
          li.classList.add("nav-active");
        }
      });
    }

    if (!reduce) void getLocomotive();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // card tilt on hover
  useEffect(() => {
    const tilt: HTMLElement[] = Array.from(document.querySelectorAll("[data-tilt]"));
    VanillaTilt.init(tilt, {
      speed: 400,
      glare: true,
      "max-glare": 0.08,
      max: 6,
      perspective: 1000,
      scale: 1.01,
    });
  }, []);

  return (
    <Container>
      <div ref={refScrollContainer}>
        <Gradient />

        {/* Hero */}
        <section
          id="home"
          data-scroll-section
          className="flex w-full items-center pb-8 pt-24 xl:min-h-screen xl:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full flex-col items-center gap-12 rounded-[2rem] border border-foreground/10 bg-card/30 p-6 pb-10 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-10 xl:flex-row xl:justify-between xl:p-14 xl:pb-20"
          >
          <motion.div
            className={styles.intro}
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            <motion.div variants={heroItem} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:text-xs sm:tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="sm:hidden">Open to full-time roles · 2027</span>
              <span className="hidden sm:inline">Looking for a full-time role · Summer 2027</span>
            </motion.div>
            <motion.h1 variants={heroItem}>
              <span className="text-6xl tracking-tighter text-foreground 2xl:text-8xl">
                Hi, I&apos;m
                <br />
              </span>
              <span className="clash-grotesk text-gradient text-6xl 2xl:text-8xl">
                Neal Manocha.
              </span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="max-w-xl text-lg tracking-tight text-foreground/90 2xl:text-xl"
            >
              I turn messy operations problems into systems people actually use.
            </motion.p>
            <motion.p
              variants={heroItem}
              className="max-w-xl tracking-tight text-muted-foreground 2xl:text-lg"
            >
              Computer Science at Georgia Tech, graduating May 2027. Interned at
              SpaceX, Tesla, Emory, and InComm. Looking for full-time product,
              operations, and strategy roles.
            </motion.p>
            <motion.span
              variants={heroItem}
              className="flex flex-row flex-wrap items-center gap-1.5 pt-4"
            >
              <Link href={LINKS.email}>
                <Button>
                  Get in touch <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link href={LINKS.resume} target="_blank">
                <Button variant="outline">
                  Resume <Download className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.span>

            <div className={cn(styles.scroll, isScrolled && styles["scroll--hidden"])}>
              Scroll to discover <TriangleDownIcon className="mt-1 animate-bounce" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            data-scroll
            data-scroll-speed="-.01"
            className="w-full max-w-[340px] xl:max-w-[380px]"
          >
            <div data-tilt className={styles.photo}>
              <Image
                src="/assets/headshot.webp"
                alt="Neal Manocha"
                fill
                priority
                sizes="(min-width: 1280px) 400px, 340px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5 pt-16">
                <p className="text-sm font-medium">Atlanta, GA</p>
                <p className="text-xs text-muted-foreground">
                  Open to Chicago, New York, San Francisco, Seattle
                </p>
              </div>
            </div>
          </motion.div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" data-scroll-section>
          <div className="my-24 flex max-w-6xl flex-col justify-start space-y-12">
            <Reveal>
              <SectionLabel>About</SectionLabel>
              <h2 className="pt-4 text-3xl font-light leading-normal tracking-tighter text-foreground xl:text-[40px]">
                I sit between computer science and industrial engineering. I&apos;m
                technical enough to build the pipelines, models, and automations,
                but what I enjoy most is the{" "}
                <span className="text-gradient font-normal">
                  operations, process, product, and strategy
                </span>{" "}
                work around them. I like small teams and cross-functional problems,
                especially in fintech and payments, hardware and manufacturing,
                infrastructure, and AI.
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} i={i} className="flex flex-col items-start">
                  <span className="clash-grotesk text-gradient text-5xl font-semibold tracking-tight xl:text-6xl">
                    <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </span>
                  <span className="mt-1 max-w-[16rem] tracking-tight text-muted-foreground xl:text-lg">
                    {stat.label}
                  </span>
                </Reveal>
              ))}
            </div>
            <Reveal className="rounded-lg border bg-card/60 p-6 xl:p-8">
              <p className="text-sm font-medium uppercase tracking-[0.15em] text-primary">
                What I&apos;m looking for
              </p>
              <p className="mt-2 text-muted-foreground">
                Full-time roles starting summer 2027:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {lookingFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border bg-background px-3 py-1.5 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" data-scroll-section>
          <div className="my-32">
            <Reveal>
              <SectionLabel>Experience</SectionLabel>
              <h2 className="mt-3 text-4xl font-semibold tracking-tighter xl:text-6xl">
                Four internships, one thread.
              </h2>
              <p className="mt-2 max-w-2xl text-base tracking-tight text-muted-foreground xl:text-lg">
                Each one came down to the same job: figure out what people need,
                then build the data, tools, and process changes that get them there.
              </p>
            </Reveal>

            <div ref={timelineRef} className="relative mt-16 pl-8 md:pl-12">
              {/* track + scroll-filled line */}
              <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-border md:left-[11px]" />
              <motion.div
                style={{ scaleY: lineScale }}
                className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-primary to-secondary md:left-[11px]"
              />
              <div className="space-y-14">
                {experience.map((job) => (
                  <Reveal key={job.company} className="relative">
                    <span className="absolute -left-8 top-1.5 h-4 w-4 rounded-full border-2 border-primary bg-background md:-left-12 md:h-6 md:w-6" />
                    <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                      <div>
                        <h3 className="clash-grotesk text-2xl font-medium tracking-tight xl:text-3xl">
                          {job.company}
                        </h3>
                        <p className="text-primary">{job.role}</p>
                      </div>
                      <p className="text-sm text-muted-foreground md:text-right">
                        {job.dates}
                        <br className="hidden md:block" />
                        <span className="md:hidden"> · </span>
                        {job.location}
                      </p>
                    </div>
                    <ul className="mt-4 max-w-3xl space-y-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3 tracking-tight text-muted-foreground">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendation */}
        <section id="recommendation" data-scroll-section>
          <Reveal className="relative my-16 overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/[10%] to-transparent p-8 md:p-14">
            <Quote className="h-10 w-10 text-primary/70" />
            <blockquote className="mt-6 max-w-4xl space-y-4 text-2xl font-light leading-snug tracking-tight xl:text-3xl">
              {recommendation.quote.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <div>
                <Link
                  href={recommendation.href}
                  target="_blank"
                  className="font-medium transition hover:text-primary"
                >
                  {recommendation.name}
                </Link>
                <p className="text-sm text-muted-foreground">{recommendation.role}</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Projects */}
        <section id="projects" data-scroll-section>
          <div className="relative isolate -z-10">
            <div
              className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-[100px] sm:-top-80 lg:-top-60"
              aria-hidden="true"
            >
              <div
                className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary via-primary to-secondary opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                style={{
                  clipPath:
                    "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                }}
              />
            </div>
          </div>
          <div className="my-32">
            <Reveal>
              <SectionLabel>Projects</SectionLabel>
              <h2 className="mt-3 text-4xl font-semibold tracking-tighter xl:text-6xl">
                Things I&apos;m building.
              </h2>
              <p className="mt-2 max-w-2xl text-base tracking-tight text-muted-foreground xl:text-lg">
                Side projects where I pick a real question, build the system to
                answer it, and write down the tradeoffs.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.title} i={i} className="h-full">
                  <Link href={project.href} target="_blank" className="group block h-full">
                    <div
                      data-tilt
                      className="flex h-full flex-col rounded-xl border bg-card/70 p-7 transition-colors duration-300 group-hover:border-primary/50"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-xs",
                            project.status === "Complete"
                              ? "border-primary/40 text-primary"
                              : "text-muted-foreground",
                          )}
                        >
                          {project.status}
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                      <h3 className="clash-grotesk mt-6 text-2xl font-medium tracking-tight">
                        {project.title}
                      </h3>
                      <p className="mt-3 tracking-tight text-muted-foreground">
                        {project.description}
                      </p>
                      <p className="mt-3 border-l-2 border-primary/60 pl-3 text-sm tracking-tight text-foreground/85">
                        {project.highlight}
                      </p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                        {project.stack.map((s) => (
                          <span key={s} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" data-scroll-section>
          <div className="my-24">
            <Reveal>
              <SectionLabel>Leadership and campus</SectionLabel>
              <h2 className="mt-3 text-4xl font-semibold tracking-tighter xl:text-5xl">
                Outside of work.
              </h2>
              <p className="mt-2 max-w-2xl text-base tracking-tight text-muted-foreground xl:text-lg">
                Leading student groups, mentoring other students, and research on
                campus.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-3 md:grid-cols-2">
              {leadership.map((item, i) => (
                <Reveal key={item.title + item.org} i={i % 2} className="h-full">
                  <div className="h-full rounded-lg border bg-card/60 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <p className="clash-grotesk text-xl font-medium tracking-tight">{item.title}</p>
                      {item.dates && (
                        <p className="shrink-0 text-xs text-muted-foreground">{item.dates}</p>
                      )}
                    </div>
                    <p className="text-sm tracking-tight text-primary">{item.org}</p>
                    {item.points.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-2.5 text-sm tracking-tight text-muted-foreground">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" data-scroll-section>
          <div className="my-32">
            <Reveal>
              <SectionLabel>Skills</SectionLabel>
              <h2 className="mt-3 text-4xl font-semibold tracking-tighter xl:text-5xl">
                What I work with.
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
              {skills.map((group, gi) => (
                <motion.div
                  key={group.group}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: gi * 0.12 } } }}
                  className="relative pl-6 xl:[margin-top:var(--offset)]"
                  style={{ "--offset": `${gi * 3}rem` } as React.CSSProperties}
                >
                  {/* vertical line that draws down */}
                  <motion.span
                    variants={{
                      hidden: { scaleY: 0 },
                      visible: { scaleY: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-primary via-primary/40 to-transparent"
                  />
                  <motion.p variants={fadeUp} className="text-xs tabular-nums text-primary">
                    {String(gi + 1).padStart(2, "0")}
                  </motion.p>
                  <motion.p
                    variants={fadeUp}
                    className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-foreground"
                  >
                    {group.group}
                  </motion.p>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <motion.li
                        key={item}
                        variants={{
                          hidden: { opacity: 0, x: -6, filter: "blur(4px)" },
                          visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                        }}
                        className="text-sm tracking-tight text-muted-foreground transition-colors duration-300 hover:text-foreground"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" data-scroll-section className="my-48">
          <Reveal className="flex flex-col items-center justify-center rounded-2xl border bg-gradient-to-br from-primary/[8%] to-transparent px-8 py-16 text-center xl:py-24">
            <h2 className="text-4xl font-medium tracking-tighter xl:text-6xl">
              Let&apos;s <span className="text-gradient clash-grotesk">talk.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base tracking-tight text-muted-foreground xl:text-lg">
              I&apos;m looking for full-time roles starting summer 2027. Based in
              Atlanta and open to Chicago, New York, San Francisco, and Seattle.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Link href={LINKS.email}>
                <Button>
                  <Mail className="mr-2 h-4 w-4" /> Email me
                </Button>
              </Link>
              <Link href={LINKS.linkedin} target="_blank">
                <Button variant="outline">
                  <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                </Button>
              </Link>
              <Link href={LINKS.github} target="_blank">
                <Button variant="outline">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Button>
              </Link>
              <Link href={LINKS.resume} target="_blank">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" /> Resume
                </Button>
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </Container>
  );
}

function Gradient() {
  return (
    <>
      {/* Upper glow */}
      <div className="absolute -top-40 right-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <svg
          className="relative left-[calc(50%-11rem)] -z-10 h-[21.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] sm:left-[calc(50%-30rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#glow-upper)"
            fillOpacity=".14"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient id="glow-upper" x1="1155.49" x2="-78.208" y1=".177" y2="474.645" gradientUnits="userSpaceOnUse">
              <stop style={{ stopColor: "hsl(var(--glow-a))" }} />
              <stop offset={1} style={{ stopColor: "hsl(var(--glow-b))" }} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Lower glow */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <svg
          className="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#glow-lower)"
            fillOpacity=".12"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient id="glow-lower" x1="1155.49" x2="-78.208" y1=".177" y2="474.645" gradientUnits="userSpaceOnUse">
              <stop style={{ stopColor: "hsl(var(--glow-a))" }} />
              <stop offset={1} style={{ stopColor: "hsl(var(--glow-b))" }} />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}
