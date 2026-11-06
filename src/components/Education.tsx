import { motion } from "framer-motion";
import { Award, ArrowUpRight, GraduationCap, Users } from "lucide-react";
import Reveal from "./Reveal";

const honours: { title: string; detail: string; url?: string }[] = [
  { title: "AWS Certified Cloud Practitioner", detail: "Amazon Web Services" },
  { title: "Foundations of Cybersecurity", detail: "Google" },
  { title: "AI Career Essentials (AiCE)", detail: "ALX" },
  { title: "Oracle Data Management Foundations Associate", detail: "Oracle" },
];

const leadership = [
  {
    title: "Lead, Front-End Web Development Club",
    detail: "Computer Science and IT Students' Association — ran free weekend tutorials and mentored peers",
  },
];

const listItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const Education = () => {
  return (
    <section id="education" className="border-t border-line py-24">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">Education &amp; honours</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative flex flex-col overflow-hidden rounded-2xl bg-ink p-7 text-paper sm:p-9">
            <GraduationCap aria-hidden className="absolute -right-6 -top-6 h-40 w-40 text-paper/[0.06]" />
            <p className="font-mono text-xs text-paper/60">Aug 2025 · Cape Coast, Ghana</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              BSc Computer Science
            </h3>
            <p className="mt-1 text-paper/70">University of Cape Coast</p>

            <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6">
              <div>
                <p className="inline-flex rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-white">
                  Second Class Upper
                </p>
                <p className="mt-2 text-sm text-paper/60">Degree classification</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Award className="h-4 w-4 text-accent" /> Certifications
              </h3>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ staggerChildren: 0.1 }}
                className="mt-4 divide-y divide-line"
              >
                {honours.map((item) => (
                  <motion.li key={item.title} variants={listItem} className="py-3 first:pt-0 last:pb-0">
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 font-medium hover:text-accent">
                        {item.title}
                        <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <p className="font-medium">{item.title}</p>
                    )}
                    <p className="text-sm text-muted">{item.detail}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>

            <Reveal delay={0.08} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Users className="h-4 w-4 text-accent" /> Leadership
              </h3>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ staggerChildren: 0.1 }}
                className="mt-4 divide-y divide-line"
              >
                {leadership.map((item) => (
                  <motion.li key={item.title} variants={listItem} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
