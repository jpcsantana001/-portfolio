import Image from "next/image";
import stagePhoto from "@/assets/joao-pedro-palco.jpg";
import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { personal, education } from "@/lib/data";

const facts = [
  { label: "Idade", value: `${personal.age} anos` },
  { label: "Localização", value: personal.location },
  {
    label: "Formação",
    value: education[0].course,
    detail: education[0].institution,
  },
  {
    label: "Atuação atual",
    value: "Assessor de Diretoria Júnior",
    detail: "Hub33 / Ademicon",
  },
  {
    label: "Sistemas",
    value: "Gestor360",
    detail: "Manutenção e evolução",
  },
];

export function About() {
  return (
    <section id="sobre" className="border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading title="Sobre mim" />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <Reveal delay={60}>
            <div className="max-w-prose space-y-5 text-muted">
              <p>
                Sou Assessor de Diretoria Júnior na Hub33, empresa ligada à Ademicon,
                em Umuarama-PR. Apoio a Diretoria Regional no dia a dia: organizo e
                acompanho demandas e pendências, cuido da agenda executiva, das
                visitas, feedbacks e treinamentos, preparo documentos, apresentações
                e atas, e monto relatórios comerciais e indicadores.
              </p>
              <p className="border-l-2 border-signal/60 pl-4 text-ink">
                Cheguei à assessoria pelo desenvolvimento: entrei na empresa como
                estagiário Full Stack e sigo cuidando do Gestor360, o sistema de
                gestão usado internamente — o que me deixa unir a visão do negócio
                com a de quem constrói a ferramenta.
              </p>
              <p>
                Comecei em tecnologia pelo suporte técnico e pela programação, e hoje
                curso Engenharia de Software na Unipar. Uso inteligência artificial
                e automação como ferramentas de produtividade — sempre buscando
                entender o problema antes de propor a solução.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="mb-8 overflow-hidden rounded-2xl border border-line bg-surface p-2">
              <Image
                src={stagePhoto}
                alt={`${personal.fullName} apresentando em um palco, com microfone`}
                placeholder="blur"
                sizes="(max-width: 768px) 90vw, 26rem"
                className="h-auto w-full rounded-xl"
              />
            </figure>
            <dl className="divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <dt className="shrink-0 text-sm text-muted">{f.label}</dt>
                  <dd className="sm:text-right">
                    <span className="block text-sm font-medium text-ink">
                      {f.value}
                    </span>
                    {f.detail && (
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {f.detail}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
