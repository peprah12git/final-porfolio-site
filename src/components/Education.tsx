import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ArrowUpRight, Eye, GraduationCap, Users } from "lucide-react";
import Reveal from "./Reveal";
import DocModal from "./DocModal";

// `file` is the certificate's PDF or image in /public/certificates, e.g. "/certificates/aws-cloud-practitioner.pdf".
// Certifications with a file get a Preview button; the rest are listed as plain text.
const honours: { title: string; detail: string; url?: string; file?: string }[] = [
  { title: "AWS Certified Cloud Practitioner", detail: "Amazon Web Services", file: "/certificates/aws-cloud-practitioner.png", url: "https://www.credly.com/badges/407e9e9c-b5d7-4af6-ad3e-896cecc66e94/public_url" },
  { title: "Foundations of Cybersecurity", detail: "Google", file: "" },
  { title: "AI Career Essentials (AiCE)", detail: "ALX", file: "" },
  { title: "Oracle Data Management Foundations Associate", detail: "Oracle", file: "" },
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
  const [preview, setPreview] = useState<(typeof honours)[number] | null>(null);
  const [lastPreview, setLastPreview] = useState<(typeof honours)[number] | null>(null);
  const shown = preview ?? lastPreview;
  const openPreview = (item: (typeof honours)[number]) => {
    setPreview(item);
    setLastPreview(item);
  };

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
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-muted">{item.detail}</p>
                      {item.file && (
                        <button
                          type="button"
                          onClick={() => openPreview(item)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium transition hover:border-ink"
                        >
                          <Eye className="h-3.5 w-3.5" /> Preview
                        </button>
                      )}
                    </div>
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
      <DocModal
        open={preview !== null}
        onClose={() => setPreview(null)}
        url={shown?.file ?? ""}
        title={shown?.title ?? ""}
        subtitle={`${shown?.detail ?? ""} • Certificate`}
        allowDownload={false}
      />
    </section>
  );
};

export default Education;
