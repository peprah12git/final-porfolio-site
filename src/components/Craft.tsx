import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import Reveal from "./Reveal";

// Both demos run entirely in the browser: they simulate the server so the behaviour is visible.

const CAPACITY = 5;
const REFILL_PER_SEC = 1;

type LogLine = { id: number; text: string; ok: boolean };

const RateLimitDemo = () => {
  const [tokens, setTokens] = useState(CAPACITY);
  const [log, setLog] = useState<LogLine[]>([]);
  const tokensRef = useRef(CAPACITY);
  const nextId = useRef(0);

  // token bucket refills continuously up to capacity
  useEffect(() => {
    const timer = window.setInterval(() => {
      tokensRef.current = Math.min(CAPACITY, tokensRef.current + REFILL_PER_SEC / 10);
      setTokens(tokensRef.current);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const send = () => {
    const id = nextId.current++;
    let line: LogLine;
    if (tokensRef.current >= 1) {
      tokensRef.current -= 1;
      line = { id, ok: true, text: "GET /api/v1/orders → 200 OK" };
    } else {
      const retry = Math.ceil((1 - tokensRef.current) / REFILL_PER_SEC);
      line = { id, ok: false, text: `GET /api/v1/orders → 429 Too Many Requests · Retry-After: ${retry}s` };
    }
    setTokens(tokensRef.current);
    setLog((prev) => [line, ...prev].slice(0, 6));
  };

  return (
    <div className="flex w-full min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">Rate limits that protect, not punish</h3>
        <span className="label tabular-nums">{Math.floor(tokens)} / {CAPACITY} tokens</span>
      </div>
      <p className="mt-1 text-sm text-muted">
        Click fast. A token bucket allows short bursts, then answers 429 with a Retry-After header while it refills
        at {REFILL_PER_SEC} request per second.
      </p>

      <div className="mt-5 flex items-center gap-4">
        <button type="button" onClick={send} className="btn-primary">
          Send request <Send className="h-4 w-4" />
        </button>
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {Array.from({ length: CAPACITY }, (_, i) => {
            const fill = Math.min(1, Math.max(0, tokens - i));
            return (
              <span key={i} className="h-3 flex-1 overflow-hidden rounded-sm bg-line">
                <span className="block h-full bg-accent transition-[width] duration-100" style={{ width: `${fill * 100}%` }} />
              </span>
            );
          })}
        </div>
      </div>

      <pre
        aria-live="polite"
        className="mt-4 min-h-[10.5rem] flex-1 overflow-x-auto rounded-lg bg-neutral-950 px-4 py-3 font-mono text-xs leading-6 text-neutral-500"
      >
        {log.length === 0 && <span className="block">waiting for requests…</span>}
        {log.map((line) => (
          <span key={line.id} className={`block ${line.ok ? "text-emerald-400" : "text-amber-400"}`}>
            {line.text}
          </span>
        ))}
      </pre>
    </div>
  );
};

type Step = { text: string; tone: "req" | "ok" | "warn" | "bad" };

const IdempotencyDemo = () => {
  const [useKey, setUseKey] = useState(true);
  const [steps, setSteps] = useState<Step[]>([]);
  const [orders, setOrders] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSteps([]);
    setOrders([]);
    setBusy(false);
  };

  // the first response is lost on the way back, so the client retries the same request
  const placeOrder = () => {
    reset();
    setBusy(true);
    const key = "7f3c-a91e";
    const header = useKey ? ` · Idempotency-Key: ${key}` : "";
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    setSteps([{ tone: "req", text: `POST /api/v1/orders${header}` }]);
    later(600, () => {
      setOrders([1042]);
      setSteps((s) => [...s, { tone: "ok", text: "server: order #1042 created, card charged GH₵120" }]);
    });
    later(1200, () => setSteps((s) => [...s, { tone: "warn", text: "network: response lost, client times out" }]));
    later(1900, () => setSteps((s) => [...s, { tone: "req", text: `retry POST /api/v1/orders${header}` }]));
    later(2500, () => {
      if (useKey) {
        setSteps((s) => [...s, { tone: "ok", text: `server: key ${key} seen, replaying 201 for order #1042` }]);
      } else {
        setOrders([1042, 1043]);
        setSteps((s) => [...s, { tone: "bad", text: "server: order #1043 created, card charged again" }]);
      }
      setBusy(false);
    });
  };

  const toneClass = { req: "text-neutral-100", ok: "text-emerald-400", warn: "text-amber-400", bad: "text-red-400" };
  const charged = orders.length * 120;

  return (
    <div className="flex w-full min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h3 className="font-semibold">Retries that never double-charge</h3>
      <p className="mt-1 text-sm text-muted">
        Networks drop responses and clients retry. Place an order with and without an idempotency key and compare
        what the customer pays.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={placeOrder} disabled={busy} className="btn-primary disabled:opacity-50">
          Place order <Send className="h-4 w-4" />
        </button>
        <label className="flex items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={useKey}
            disabled={busy}
            onChange={(e) => setUseKey(e.target.checked)}
            className="accent-[rgb(var(--accent))]"
          />
          send Idempotency-Key
        </label>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset demo"
          className="ml-auto rounded-md p-2 text-muted transition hover:bg-ink/5 hover:text-ink"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <pre
        aria-live="polite"
        className="mt-4 min-h-[7.5rem] flex-1 overflow-x-auto rounded-lg bg-neutral-950 px-4 py-3 font-mono text-xs leading-6 text-neutral-500"
      >
        {steps.length === 0 && <span className="block">no requests yet…</span>}
        {steps.map((step, i) => (
          <span key={i} className={`block ${toneClass[step.tone]}`}>
            {step.text}
          </span>
        ))}
      </pre>

      <div className="mt-4 flex items-baseline justify-between gap-4 text-sm">
        <span className="text-muted">
          orders in database: <span className="font-mono text-ink">{orders.length ? orders.map((o) => `#${o}`).join(", ") : "none"}</span>
        </span>
        <span className={`font-mono tabular-nums ${orders.length > 1 ? "text-red-500" : "text-ink"}`}>
          charged GH₵{charged}
        </span>
      </div>
    </div>
  );
};

const Craft = () => {
  return (
    <section id="craft" className="border-t border-line py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="section-title">Backend is in the details</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Two things a good API gets right that users never notice until they go wrong. Both are live, so try them.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="flex min-w-0">
            <RateLimitDemo />
          </Reveal>
          <Reveal delay={0.08} className="flex min-w-0">
            <IdempotencyDemo />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Craft;
