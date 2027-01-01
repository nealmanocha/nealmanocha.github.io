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
} from "lucide-react";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import VanillaTilt from "vanilla-tilt";
import {
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { EMAIL } from "@/components/Footer";
import { CHRISTMAS, PIXEL } from "@/lib/theme";
import AtlantaScene from "@/components/AtlantaScene";
import PixelBrickFrame from "@/components/PixelBrickFrame";
import ChristmasScene from "@/components/ChristmasScene";
import Snowfall from "@/components/Snowfall";
import PixelWoodFrame from "@/components/PixelWoodFrame";
import HolidayFireworks from "@/components/HolidayFireworks";

/* ---------------------------------------------------------------- */
/*  Content. Edit text here.                                        */
/* ---------------------------------------------------------------- */

const LINKS = {
  email: `mailto:${EMAIL}`,
  linkedin: "https://www.linkedin.com/in/neal-manocha/",
  github: "https://github.com/nealmanocha",
  resume: "/Neal_Manocha_Resume.pdf",
};

const lookingFor = [
  "Product/Project Manager",
  "APM and rotational PM programs",
  "Business Analyst",
  "Business operations and strategy",
  "Associate Consultant",
  "Operations Engineer/Manager",
  "Process Engineer",
  "Systems Engineer",
  "Supply Chain Manager",
  "Supply chain and operations leadership programs",
  "Quantitative Analyst",
  "AI-enabled operations and transformation",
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
    role: "Systems Engineering Intern",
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
    role: "Global Supply Chain Analyst Intern",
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
    title: "Georgia Tech Men's Basketball Lineup Lab",
    status: "Complete",
    description:
      "A basketball analytics platform built with the Georgia Tech Men's Basketball coaching staff through the Sports Performance Intelligence Platforms VIP. It turns play-by-play into possession-level five-man lineups, separates lineup fit from individual talent with a ridge-regression synergy rating, and tracks how transfers and freshmen adapt.",
    highlight:
      "Also scores lineups that have never played together against an opponent's style, with adjustable weights for coaches.",
    stack: ["Python", "Ridge regression", "SQLite", "FastAPI", "Plotly"],
    href: "https://github.com/nealmanocha/gt-lineup-tracker",
  },
  {
    title: "Family Reimbursement Tracker",
    status: "Complete",
    description:
      "My dad reimburses my sister and me for purchases we agree on, and tracking them over text was messy. This app gives us one list: we log a purchase, he marks it paid or declined, and everyone sees what's still open. Snap a receipt and an LLM fills in the form.",
    highlight:
      "Designed from scratch (user stories, data model, state machine, API) and built in layers. Hand-checked 23 real receipts: 17 (74%) had every field right, so a person always confirms the form before anything is saved.",
    stack: ["Python", "FastAPI", "Supabase", "Postgres", "React", "Gemini API"],
    href: "https://github.com/nealmanocha/reimbursement-tracker",
  },
  {
    title: "Sensor Data Pipeline",
    status: "Complete",
    description:
      "An end-to-end streaming pipeline that runs entirely on a laptop. Simulated temperature sensors publish readings to Kafka, a stream processor validates them and flags anomalies, a sink batches them into Parquet files in an S3 data lake, and DuckDB queries the lake with SQL.",
    highlight:
      "Built for failure: bad messages go to a dead letter queue instead of crashing the processor, and Kafka offsets are committed only after S3 confirms the write, so a crash can duplicate a batch but not lose one.",
    stack: ["Python", "Kafka", "Docker", "S3 (LocalStack)", "Parquet", "DuckDB"],
    href: "https://github.com/nealmanocha/sensor-pipeline",
  },
  {
    title: "Automatic Cat Feeder",
    status: "In progress",
    description:
      "A feeder that refills my cats' bowl by itself. A camera will watch the bowl, and a Raspberry Pi will decide when it's low and run a motor that turns the knob on a store-bought cereal dispenser. I designed the 3D-printed parts that connect the motor to the knob, and the hardware cost about $200 in total.",
    highlight:
      "Starting simple: version 1 will measure how much of the bowl is covered by kibble-colored pixels, with no machine learning. A small image classifier trained on my own photos will replace it only if it does better. Parts are printing now, and the software is next.",
    stack: ["Raspberry Pi", "Python", "Computer vision", "PyTorch", "Fusion", "3D printing"],
    href: "https://github.com/nealmanocha/cat-food-dispenser",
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
    points: [
      "Worked on the Data Operations subteam for Georgia Tech's Formula SAE team.",
      "Also contributed to the Finance/Outreach subteam.",
    ],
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
      "Upgraded the fraternity house's ethernet setup.",
      "Managed the house's security system.",
      "Updated and maintained the chapter website.",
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
    points: [
      "Hosted live radio broadcasts on WREK 91.1 FM.",
      "Handled audio production for each show.",
      "Helped with day-to-day station operations.",
    ],
  },
  {
    title: "Lean Six Sigma Yellow Belt",
    org: "Certification",
    dates: "",
    points: ["Issued through Georgia Tech Scheller College of Business."],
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
  const locoRef = useRef<{
    scrollTo: (target: string | HTMLElement, options?: Record<string, unknown>) => void;
  } | null>(null);

  // slow, eased glide down to the About section
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function glideTo(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : 1.8;
    if (locoRef.current) {
      locoRef.current.scrollTo(target, { duration, easing: easeInOutCubic, offset: -40 });
      return;
    }
    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + window.scrollY - 40;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = duration ? Math.min((now - t0) / (duration * 1000), 1) : 1;
      window.scrollTo(0, start + (end - start) * easeInOutCubic(p));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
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
      if (!refScrollContainer.current) return;
      const Locomotive = (await import("locomotive-scroll")).default;
      locoRef.current = new Locomotive({
        el: refScrollContainer.current,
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
        {PIXEL ? (
          <>
            {CHRISTMAS && <Snowfall />}
            <HolidayFireworks />
          </>
        ) : (
          <Gradient />
        )}

        {/* Hero */}
        <section
          id="home"
          data-scroll-section
          className={cn(
            "relative flex w-full",
            PIXEL
              ? "min-h-[100svh] items-start pb-8 pt-28 xl:min-h-screen xl:pt-32"
              : "items-center pb-8 pt-24 xl:min-h-screen xl:pt-28",
          )}
        >
          {PIXEL && (
            <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2">
              {CHRISTMAS ? (
                <ChristmasScene className="h-full w-full" />
              ) : (
                <AtlantaScene className="h-full w-full" />
              )}
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-background" />
            </div>
          )}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "flex w-full flex-col items-center gap-12 xl:flex-row xl:justify-between",
              PIXEL
                ? "xl:items-start"
                : "relative rounded-[2rem] border border-foreground/10 bg-card/30 p-6 pb-10 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-10 xl:p-14 xl:pb-20",
            )}
          >
          <motion.div
            className={styles.intro}
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            <motion.h1
              variants={heroItem}
              className={cn(
                "clash-grotesk text-gradient font-medium leading-[0.95] tracking-tight",
                PIXEL ? "text-5xl sm:text-6xl 2xl:text-7xl" : "text-6xl sm:text-7xl 2xl:text-9xl",
              )}
            >
              Neal Manocha
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="max-w-xl pt-2 text-lg tracking-tight text-foreground/90 2xl:text-xl"
            >
              Graduating May 2027 and looking for full-time roles in product,
              operations, and strategy.
            </motion.p>
            <motion.div
              variants={heroItem}
              className={cn(
                "flex items-center gap-3 text-xs uppercase tracking-[0.08em] sm:tracking-[0.18em]",
                PIXEL ? "pixel-sig font-semibold text-foreground" : "text-muted-foreground",
              )}
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-px w-8 origin-left bg-primary"
              />
              Georgia Tech · B.S. Computer Science
            </motion.div>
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

            <a
              href="#about"
              aria-label="Scroll down"
              onClick={(e) => {
                e.preventDefault();
                glideTo("about");
              }}
              className={cn(styles.scroll, isScrolled && styles["scroll--hidden"])}
            >
              <span className="scroll-cue flex h-14 w-14 items-center justify-center rounded-full border border-muted-foreground/70 transition-colors duration-300 hover:border-foreground hover:text-foreground">
                <TriangleDownIcon className="h-9 w-9 translate-y-1 animate-bounce" />
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            data-scroll
            data-scroll-speed="-.01"
            className={cn(
              "w-full",
              PIXEL ? "hidden max-w-[300px] xl:block" : "max-w-[340px] xl:max-w-[380px]",
            )}
          >
            {(() => {
              const photo = (
                <div
                  data-tilt={PIXEL ? undefined : true}
                  className={cn(styles.photo, PIXEL && "!rounded-none !border-0")}
                >
                  <Image
                    src="/assets/headshot.webp"
                    alt="Neal Manocha"
                    fill
                    priority
                    sizes="(min-width: 1280px) 400px, 340px"
                    className="object-cover"
                  />
                </div>
              );
              return PIXEL ? (
                <div className="flex flex-col items-center">
                  <div
                    data-tilt
                    role="button"
                    tabIndex={0}
                    aria-label="Set off fireworks"
                    title="Click me"
                    onClick={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      window.dispatchEvent(
                        new CustomEvent("holiday-burst", {
                          detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
                        }),
                      );
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        const r = e.currentTarget.getBoundingClientRect();
                        window.dispatchEvent(
                          new CustomEvent("holiday-burst", {
                            detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
                          }),
                        );
                      }
                    }}
                    className="w-full cursor-pointer drop-shadow-[6px_8px_0_rgba(5,8,32,0.6)] outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {CHRISTMAS ? (
                      <PixelWoodFrame>{photo}</PixelWoodFrame>
                    ) : (
                      <PixelBrickFrame>{photo}</PixelBrickFrame>
                    )}
                  </div>
                </div>
              ) : (
                photo
              );
            })()}
          </motion.div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" data-scroll-section>
          <div className="my-24 flex max-w-6xl flex-col justify-start space-y-12">
            <Reveal>
              <SectionLabel>About</SectionLabel>
              <p className="max-w-3xl pt-4 text-lg leading-relaxed tracking-tight text-foreground/90 xl:text-xl">
                I sit between computer science and industrial engineering. I&apos;m
                technical enough to build the pipelines, models, and automations,
                but what I enjoy most is the operations, process, product, and
                strategy work around them. I like small teams and cross-functional problems,
                especially in fintech and payments, hardware and manufacturing,
                infrastructure, and AI.
              </p>
            </Reveal>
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
              <h2 className="section-title text-4xl font-semibold tracking-tighter xl:text-6xl">
                Experience
              </h2>
            </Reveal>

            <div ref={timelineRef} className="relative mt-16 pl-8 md:pl-12">
              {/* track + scroll-filled line */}
              <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-border md:left-[11px]" />
              <motion.div
                style={{ scaleY: lineScale }}
                className="candy-line absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-primary to-secondary md:left-[11px]"
              />
              <div className="space-y-14">
                {experience.map((job) => (
                  <Reveal key={job.company} className="relative">
                    <span className="peppermint keep-round absolute -left-8 top-1.5 h-4 w-4 rounded-full border-2 border-primary bg-background md:-left-12 md:h-6 md:w-6" />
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
            <SectionLabel>Recommendation</SectionLabel>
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
              <h2 className="section-title text-4xl font-semibold tracking-tighter xl:text-6xl">
                Projects
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {projects.map((project, i) => (
                <Reveal
                  key={project.title}
                  i={i}
                  // an odd card out fills the last row
                  className={cn(
                    "h-full",
                    i === projects.length - 1 && i % 2 === 0 && "md:col-span-2",
                  )}
                >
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
              <h2 className="section-title text-4xl font-semibold tracking-tighter xl:text-6xl">
                Leadership and Campus
              </h2>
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
              <h2 className="section-title text-4xl font-semibold tracking-tighter xl:text-6xl">
                Skills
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
                  className="relative pl-6"
                >
                  {/* vertical line that draws down */}
                  <motion.span
                    variants={{
                      hidden: { scaleY: 0 },
                      visible: { scaleY: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    className="candy-line absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-primary via-primary/40 to-transparent"
                  />
                  <motion.p
                    variants={fadeUp}
                    className="text-sm font-medium uppercase tracking-[0.18em] text-foreground"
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
              Let&apos;s talk.
            </h2>
            <p className="mt-3 max-w-xl text-base tracking-tight text-muted-foreground xl:text-lg">
              I&apos;m looking for full-time roles starting summer 2027. Based in
              Atlanta and open to relocating.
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
