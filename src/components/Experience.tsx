import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal";

type Role = { title: string; company: string; period?: string; points: string[] };

const experiences: Role[] = [
  {
    title: "Backend Engineer",
    company: "AmaliTech Ghana",
    period: "Nov 2025 — Present",
    points: [
      "Design and build scalable backend systems and REST APIs in Java and Spring Boot across client-facing and internal projects",
      "Built a fail-fast 4-gate validation pipeline that catches 95% of data inconsistencies before they reach production dashboards",
      "Built a SharePoint sync engine on the Microsoft Graph API that diffs score sheets against prior versions, cutting manual reconciliation time by 90%",
      "Streamed real-time pipeline progress over Server-Sent Events, so admins see each gate pass or fail instead of a blocking spinner",
    ],
  },
  {
    title: "AI Training Contractor (Video Annotation)",
    company: "Micro · Individual contractor",
    period: "Sep 2026 — Oct 2026",
    points: [
      "Watched video of robots performing everyday manipulation tasks, such as opening bags, picking up objects, closing zips and building structures, and labelled each action against the project's given parameters to produce training data for AI models",
      "Followed detailed annotation guidelines to keep labels accurate and consistent",
    ],
  },
  {
    title: "Software Engineer & Skills Trainer",
    company: "Nexton IT Solution",
    period: "Present",
    points: [
      "Teach students electronics and robotics, bridging the gap between classroom theory and hands-on building",
      "Spark students' interest in technology through practical projects they can build themselves",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Code Coast Central Tech Hub",
    period: "Sep 2023 — Dec 2024",
    points: [
      "Built and maintained responsive UI components from design mockups",
      "Integrated REST APIs alongside backend engineers, with correct data rendering and error handling",
    ],
  },
];

const Experience = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="border-t border-line py-24">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="section-title">Experience</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Backend engineering today, with a frontend background behind it.
          </p>
        </Reveal>

        <div className="relative">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
          />
          <ol ref={listRef} className="space-y-10 pl-8">
            {experiences.map((exp) => (
              <li key={exp.title} className="relative">
                <Reveal>
                  <span className="absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-accent bg-paper" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-semibold">
                      {exp.title} <span className="font-normal text-muted">· {exp.company}</span>
                    </h3>
                    {exp.period && <span className="label tabular-nums">{exp.period}</span>}
                  </div>
                  {exp.points.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {exp.points.map((point) => (
                        <li key={point} className="leading-relaxed text-muted">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
