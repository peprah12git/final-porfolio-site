import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import profileImage from "/peprah.jpg";

const headline = ["I", "build", "the", "APIs", "and", "services", "that", "keep", "products", "running,", "even"];

const word = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// illustrative request/response, shown line by line like a terminal session
const session: { text: string; tone?: "cmd" | "ok" | "key" | "dim" }[] = [
  { text: "$ curl -i localhost:8080/api/v1/orders/1042", tone: "cmd" },
  { text: "HTTP/1.1 200 OK", tone: "ok" },
  { text: "content-type: application/json · 23 ms", tone: "dim" },
  { text: "{" },
  { text: '  "id": 1042,', tone: "key" },
  { text: '  "status": "out_for_delivery",', tone: "key" },
  { text: '  "updatedAt": "2026-11-06T09:14:02Z"', tone: "key" },
  { text: "}" },
];

const toneClass = {
  cmd: "text-neutral-100",
  ok: "text-emerald-400",
  key: "text-sky-300",
  dim: "text-neutral-500",
};

const Hero = () => {
  return (
    <section className="container-page pb-20 pt-32 sm:pb-28 sm:pt-40">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <p className="label">Backend engineer · BSc Computer Science, UCC</p>
        <p className="label flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Open to new roles
        </p>
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.045, delayChildren: 0.1 }}
        className="mt-8 max-w-5xl text-[clamp(2.4rem,7vw,5.25rem)] font-semibold leading-[1.04] tracking-[-0.04em]"
      >
        {headline.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span variants={word} className="inline-block">
              {w}&nbsp;
            </motion.span>
          </span>
        ))}
        <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span variants={word} className="relative inline-block whitespace-nowrap">
            under load.
            <svg
              aria-hidden
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="absolute -bottom-1 left-0 h-3 w-[92%] text-accent sm:h-4"
            >
              <motion.path
                d="M3 9 C 30 3, 52 13, 82 7 S 132 2, 160 8 S 188 10, 197 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 1, ease: "easeInOut" }}
              />
            </svg>
          </motion.span>
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-[auto_1fr_auto] md:items-start"
      >
        <img
          src={profileImage}
          alt="Mensah Peprah Emmanuel"
          className="h-20 w-20 rounded-xl object-cover grayscale transition duration-500 hover:grayscale-0"
        />
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          Hi, I'm Peprah — a backend engineer working on APIs, data and the
          services behind them. I design and build scalable
          backend systems in Java and Spring Boot, and cross-platform mobile
          apps in Flutter.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="btn-primary">
            See the work <ArrowDown className="h-4 w-4" />
          </a>
          <a href="/Mensah_Peprah_Emmanuel_CV.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Download CV <Download className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        aria-hidden
        className="mt-14 overflow-hidden rounded-xl border border-line bg-neutral-950 shadow-xl shadow-black/10"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-xs text-neutral-500">bash</span>
        </div>
        <motion.pre
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 1.1 }}
          className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-neutral-300 sm:text-sm"
        >
          {session.map((line, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }}
              className={`block ${line.tone ? toneClass[line.tone] : ""}`}
            >
              {line.text}
            </motion.span>
          ))}
          <motion.span
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="block text-neutral-100"
          >
            $ <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-neutral-300" />
          </motion.span>
        </motion.pre>
      </motion.div>
    </section>
  );
};

export default Hero;
