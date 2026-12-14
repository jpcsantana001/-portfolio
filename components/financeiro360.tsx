import { financeiro360 as f } from "@/lib/data";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
      {children}
    </p>
  );
}

/** Estudo de caso do Financeiro360 (problema → solução → decisões → resultado). */
export function Financeiro360Case() {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <header className="border-b border-line p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-medium text-ink">{f.name}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 px-2.5 py-0.5 text-xs text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Em uso
          </span>
        </div>
        <p className="mt-1.5 text-base text-ink/80">{f.subtitle}</p>
        <p className="mt-1 text-sm text-muted">{f.meta}</p>
      </header>

      <div className="border-b border-line p-8 md:p-10">
        <Label>O problema</Label>
        <p className="max-w-prose leading-relaxed text-muted">{f.problem}</p>
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>A solução</Label>
        <p className="mb-6 max-w-prose leading-relaxed text-muted">{f.solutionIntro}</p>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {f.solution.map((s, i) => (
            <li
              key={s.title}
              className={`bg-void p-5 ${
                i === f.solution.length - 1 && f.solution.length % 2 === 1
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <h4 className="text-sm font-medium text-ink">{s.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>Decisões técnicas que tomei</Label>
        <ol className="space-y-4">
          {f.decisions.map((d, i) => (
            <li key={d.title} className="flex gap-4">
              <span className="mt-0.5 font-mono text-xs text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-medium text-ink">{d.title}.</span> {d.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-b border-line bg-signal/[0.06] p-8 md:p-10">
        <Label>Resultado</Label>
        <ul className="grid gap-4 md:grid-cols-3">
          {f.results.map((r) => (
            <li
              key={r}
              className="flex gap-3 text-sm leading-relaxed text-ink"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              {r}
            </li>
          ))}
        </ul>
      </div>

      <div className="p-8 md:p-10">
        <Label>Stack</Label>
        <dl className="divide-y divide-line">
          {f.stack.map((group) => (
            <div
              key={group.area}
              className="grid gap-1 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-8"
            >
              <dt className="text-sm font-medium text-ink">{group.area}</dt>
              <dd className="text-sm leading-relaxed text-muted">{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
