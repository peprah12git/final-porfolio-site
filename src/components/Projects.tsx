import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

type Product = {
  title: string;
  category: string;
  description: string;
  built: { heading: string; items: string[] }[];
  stack: string[];
  tint: string;
  diagram: { title: string; steps: string[]; chips: string[] };
};

const products: Product[] = [
  {
    title: "GasUp",
    category: "LPG delivery platform · Spring Boot backend and Flutter app",
    description:
      "Customers order LPG gas refills from their phones; delivery riders sign up, get verified and handle the deliveries. I built the backend and the cross-platform mobile app.",
    built: [
      {
        heading: "Backend — Java 21, Spring Boot 3, PostgreSQL/PostGIS",
        items: [
          "50+ REST endpoints and 13 JPA entities covering customer, rider and admin roles",
          "A 7-state order lifecycle with server-side transition guards enforced per role",
          "Geofence-based dynamic pricing with PostGIS spatial queries, plus automatic detection of overlapping zones",
          "Rider onboarding and moderation (Cloudinary uploads, verify, suspend, reinstate) and PostGIS \"nearby riders\" search",
          "Schema evolved through 16 Flyway migrations without breaking existing data; multi-stage Docker build with health checks",
        ],
      },
      {
        heading: "Mobile app — Flutter, Dart, Riverpod",
        items: [
          "Customer ordering end to end: cylinder selection, price quotes, Google Maps address picking with live location, tracking and cancellation",
          "OTP sign-in, secure token storage, automatic token refresh and password-reset deep links",
          "Feature-based architecture with Riverpod, a shared Dio layer, GetIt and Freezed models across ~19,000 lines of Dart, with unit and widget tests",
        ],
      },
    ],
    stack: ["Java 21", "Spring Boot 3", "PostgreSQL / PostGIS", "Redis", "Flyway", "Docker", "Cloudinary", "Flutter", "Dart", "Riverpod"],
    tint: "#06371F",
    diagram: {
      title: "Order lifecycle",
      steps: ["Quote", "Create", "Accept / reject", "Pickup", "In transit", "Arrival", "Completed / cancelled"],
      chips: ["guards per role", "PostGIS pricing", "16 migrations"],
    },
  },
  {
    title: "AWS Cloud & DevOps",
    category: "Infrastructure as code · CI/CD",
    description:
      "End-to-end cloud infrastructure provisioned entirely through code, with automated pipelines and no manual console setup.",
    built: [
      {
        heading: "What I built",
        items: [
          "Infrastructure as code with CloudFormation (including nested stacks with GitSync) and AWS SAM, provisioning ECS, VPC, RDS and DynamoDB",
          "CI/CD with GitHub Actions authenticating through OIDC federation, so no environment holds long-lived AWS credentials",
          "Containerised services on ECS Fargate from Amazon ECR, released with CodeDeploy blue/green deployments for zero downtime",
          "RDS PostgreSQL, ElastiCache Redis and DynamoDB, with credentials kept in AWS Secrets Manager",
        ],
      },
    ],
    stack: ["AWS", "CloudFormation", "AWS SAM", "ECS Fargate", "ECR", "CodeDeploy", "GitHub Actions", "Docker"],
    tint: "#1f2a44",
    diagram: {
      title: "Release pipeline",
      steps: ["git push", "GitHub Actions", "OIDC → AWS", "Image to ECR", "CodeDeploy blue/green", "ECS Fargate"],
      chips: ["RDS PostgreSQL", "ElastiCache Redis", "DynamoDB", "Secrets Manager"],
    },
  },
];

const clientSites = [
  {
    title: "Ornama Studios",
    category: "Agency website",
    description:
      "Product, digital and content marketing agency — service pages, case studies, insights and a project inquiry flow.",
    image: "/projects/ornama.jpg",
    url: "https://ornama-v2.vercel.app/",
    domain: "ornama-v2.vercel.app",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "ARXYN Development",
    category: "Company website",
    description:
      "Architecture, interior design and project management firm — cinematic hero, services showcase and project gallery.",
    image: "/projects/arxyn.jpg",
    url: "https://arxyndevelopment.com/",
    domain: "arxyndevelopment.com",
    tags: ["React", "Framer Motion"],
  },
  {
    title: "SK Carpet Center",
    category: "Business website",
    description:
      "Carpet, rug and artificial grass supplier and installer — showroom collections, spaces served, past work and WhatsApp enquiries.",
    image: "/projects/skcarpet.jpg",
    url: "https://skcarpet.vercel.app/",
    domain: "skcarpet.vercel.app",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

// a vertical flow of steps that lights up one by one as it scrolls into view
const FlowDiagram = ({ tint, diagram }: { tint: string; diagram: Product["diagram"] }) => (
  <div
    className="relative flex flex-col justify-center overflow-hidden rounded-2xl p-6 text-white sm:p-10"
    style={{ backgroundColor: tint }}
  >
    <p className="font-mono text-xs uppercase tracking-widest text-white/50">{diagram.title}</p>
    <motion.ol
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.12 }}
      className="mt-6 space-y-1"
    >
      {diagram.steps.map((step, i) => (
        <motion.li
          key={step}
          variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}
        >
          <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2.5 font-mono text-sm">
            <span className="tabular-nums text-white/40">{String(i + 1).padStart(2, "0")}</span>
            {step}
          </div>
          {i < diagram.steps.length - 1 && <ArrowDown aria-hidden className="mx-auto my-0.5 h-3.5 w-3.5 text-white/35" />}
        </motion.li>
      ))}
    </motion.ol>
    <ul className="mt-6 flex flex-wrap gap-2">
      {diagram.chips.map((chip) => (
        <li key={chip} className="rounded-full border border-white/20 px-3 py-1 font-mono text-xs text-white/70">
          {chip}
        </li>
      ))}
    </ul>
  </div>
);

const Projects = () => {
  return (
    <section id="work" className="border-t border-line py-24">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">Selected work</h2>
          <p className="label">2023 — 2026</p>
        </Reveal>

        <div className="mt-14 space-y-24">
          {products.map((project, index) => (
            <Reveal key={project.title}>
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={index % 2 ? "lg:order-2" : ""}>
                  <p className="label">{project.category}</p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{project.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

                  {project.built.map((group) => (
                    <div key={group.heading}>
                      <h4 className="mt-8 text-sm font-semibold">{group.heading}</h4>
                      <ul className="mt-3 space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-3 leading-relaxed text-muted">
                            <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <p className="mt-6 font-mono text-xs leading-6 text-muted">{project.stack.join(" / ")}</p>
                </div>

                <FlowDiagram tint={project.tint} diagram={project.diagram} />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-28">
          <h3 className="text-xl font-semibold tracking-tight">Client websites</h3>
        </Reveal>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {clientSites.map((site, index) => (
            <Reveal key={site.title} delay={index * 0.08}>
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="overflow-hidden rounded-xl border border-line bg-surface">
                  <div className="flex items-center gap-3 border-b border-line px-3 py-2">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-line" />
                      <span className="h-2 w-2 rounded-full bg-line" />
                      <span className="h-2 w-2 rounded-full bg-line" />
                    </div>
                    <span className="label truncate">{site.domain}</span>
                  </div>
                  <img
                    src={site.image}
                    alt={`${site.title} homepage`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold">{site.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{site.description}</p>
                    <p className="label mt-3">{site.tags.join(" / ")}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
