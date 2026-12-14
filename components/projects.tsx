import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Gestor360Case } from "./gestor360";
import { Financeiro360Case } from "./financeiro360";

export function Projects() {
  return (
    <section id="projetos" className="border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading title="Projetos" />
        </Reveal>

        <Reveal delay={60}>
          <Gestor360Case />
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-6">
            <Financeiro360Case />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 flex items-center justify-center rounded-xl border border-dashed border-line px-8 py-10 text-center">
            <p className="text-sm text-muted">
              Mais projetos em construção — este espaço está reservado para os
              próximos.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
