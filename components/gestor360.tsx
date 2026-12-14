import { gestor360 as g } from "@/lib/data";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
      {children}
    </p>
  );
}

/** Estudo de caso do Gestor360 (contexto → o que fiz → módulos → resultados). */
export function Gestor360Case() {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <header className="border-b border-line p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-medium text-ink">{g.name}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 px-2.5 py-0.5 text-xs text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Em produção
          </span>
        </div>
        <p className="mt-1.5 text-base text-ink/80">{g.subtitle}</p>
        <p className="mt-1 text-sm text-muted">{g.meta}</p>
        <p className="mt-6 max-w-prose leading-relaxed text-muted">{g.description}</p>
      </header>

      <div className="grid border-b border-line md:grid-cols-3">
        {g.results.map((r) => (
          <div
            key={r.value}
            className="border-b border-line bg-signal/[0.06] p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <p className="text-4xl font-medium tracking-tight text-signal">{r.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{r.text}</p>
          </div>
        ))}
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>Contexto</Label>
        <p className="max-w-prose leading-relaxed text-muted">{g.context}</p>
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>O que eu fiz</Label>
        <ol className="space-y-4">
          {g.work.map((w, i) => (
            <li key={w.title} className="flex gap-4">
              <span className="mt-0.5 font-mono text-xs text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-medium text-ink">{w.title}.</span> {w.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>Módulos novos que desenvolvi</Label>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {g.newModules.map((m) => (
            <li key={m.title} className="bg-void p-5">
              <h4 className="text-sm font-medium text-ink">{m.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-b border-line p-8 md:p-10">
        <Label>Stack</Label>
        <p className="font-mono text-xs leading-relaxed text-signal">{g.stack}</p>
      </div>

      <div className="p-8 md:p-10">
        <Label>Competências</Label>
        <div className="flex flex-wrap gap-2">
          {g.skills.map((s) => (
            <span
              key={s}
              className="rounded-md bg-void px-3 py-1.5 text-xs text-ink ring-1 ring-inset ring-line"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
