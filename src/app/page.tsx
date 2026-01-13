import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import CaseCard from "@/components/CaseCard";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import GeometricBackground from "@/components/GeometricBackground";
import Link from "next/link";
import Scene3D from "@/components/Scene3D";
import ContactSection from "@/components/ContactSection";

const services = [
  {
    title: "Sistemas sob medida",
    description:
      "Desenvolvimento completo de sistemas que se adaptam perfeitamente aos seus processos e necessidades específicas.",
  },
  {
    title: "Integrações complexas",
    description:
      "Conectamos seus sistemas existentes de forma inteligente, eliminando retrabalho e inconsistências de dados.",
  },
  {
    title: "Automação de processos",
    description:
      "Automatizamos tarefas repetitivas e fluxos de trabalho, liberando sua equipe para o que realmente importa.",
  },
  {
    title: "Dashboards e BI",
    description:
      "Visualize seus dados de forma clara e tome decisões baseadas em informações precisas e em tempo real.",
  },
  {
    title: "Apps internos",
    description:
      "Aplicações mobile e web para uso interno que aumentam a produtividade e a comunicação da sua equipe.",
  },
];

const cases = [
  {
    client: "Empresa de Logística",
    problem: "Sistema legado fragmentado causando 40% de retrabalho diário",
    solution:
      "Desenvolvemos uma plataforma unificada integrando estoque, rotas e entregas em tempo real",
    result: "Redução de 85% no retrabalho e economia de R$ 2M/ano",
  },
  {
    client: "Rede de Clínicas",
    problem: "Gestão manual de agendamentos gerando conflitos e insatisfação",
    solution:
      "Sistema de agendamento inteligente com confirmação automática e gestão de recursos",
    result: "30% mais consultas realizadas e NPS de 92",
  },
  {
    client: "Indústria Alimentícia",
    problem: "Falta de rastreabilidade na cadeia de produção",
    solution:
      "Plataforma de rastreamento completo do campo à mesa com dashboards em tempo real",
    result: "100% de conformidade regulatória e tempo de auditoria reduzido em 70%",
  },
];

const painPoints = [
  {
    title: "Retrabalho constante",
    description: "Sua equipe gasta horas refazendo o que deveria funcionar",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
  },
  {
    title: "Processos travados",
    description: "Fluxos complexos que ninguém entende ou consegue otimizar",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    title: "Erros recorrentes",
    description: "Dados inconsistentes que geram decisões erradas",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
    ),
  },
  {
    title: "Falta de integração",
    description: "Sistemas que não conversam entre si",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

const pillars = [
  {
    number: "01",
    title: "Diagnóstico profundo",
    description:
      "Entendemos seu negócio antes de escrever uma única linha de código. Mapeamos processos, identificamos gargalos e definimos prioridades.",
  },
  {
    number: "02",
    title: "Desenvolvimento sob medida",
    description:
      "Construímos soluções que se encaixam perfeitamente na sua operação, não o contrário. Tecnologia que serve ao processo.",
  },
  {
    number: "03",
    title: "Implementação inteligente",
    description:
      "Implantação gradual e acompanhada, garantindo adoção real e resultados mensuráveis desde o primeiro dia.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
        <GeometricBackground />

        <div className="container-mib relative z-10 pt-32 pb-20">
          <div className="max-w-4xl">
            <AnimateOnScroll animation="fade-in-up">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-black mb-8">
                Seu sistema,
                <br />
                <span className="text-gray-400">do jeito que deveria ser.</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-up" delay={200}>
              <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mb-12 leading-relaxed">
                Software sob medida que elimina fricção e traz alívio imediato
                às operações da sua empresa.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contato" variant="primary" size="lg">
                  Falar com especialista
                </Button>
                <Button href="/servicos" variant="outline" size="lg">
                  Nossos serviços
                </Button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* O Problema Section */}
      <section className="py-32 bg-gray-50">
        <div className="container-mib">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll animation="slide-in-left">
              <div>
                <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                  O Problema
                </span>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight text-black mb-6">
                  Soluções prontas não entendem o seu negócio.
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Softwares genéricos forçam você a adaptar seus processos às
                  limitações da ferramenta. O resultado? Ineficiência,
                  frustrações e perda de tempo.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-in-right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {painPoints.map((point, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 border border-gray-200 hover:border-[#0038FF] transition-colors duration-300"
                  >
                    <div className="text-[#0038FF] mb-4">{point.icon}</div>
                    <h3 className="text-lg font-semibold text-black mb-2">
                      {point.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{point.description}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* A Solução MIB Section */}
      <section className="py-32 bg-white">
        <div className="container-mib">
          <AnimateOnScroll animation="fade-in-up" className="text-center mb-20">
            <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
              A Solução
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Tecnologia que entende processos.
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Nossa abordagem combina análise profunda do seu negócio com
              desenvolvimento de alta qualidade.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <AnimateOnScroll
                key={index}
                animation="fade-in-up"
                delay={index * 150}
              >
                <div className="relative p-8 border-l-2 border-[#0038FF]">
                  <span className="text-6xl font-bold text-gray-100 absolute -top-4 left-4">
                    {pillar.number}
                  </span>
                  <div className="relative z-10">
                    <h3 className="text-xl font-semibold text-black mb-4">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* O Alívio Section */}
      <section className="py-32 bg-gray-50">
        <div className="container-mib">
          <div className="max-w-4xl mx-auto text-center">
            <AnimateOnScroll animation="scale-in">
              <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                O Resultado
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-8 leading-tight">
                A sensação de finalmente ter o sistema certo.
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                Menos ruído. Mais eficiência. Processos que fluem naturalmente e
                uma equipe que pode focar no que realmente importa.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-up" delay={300}>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-4xl font-bold text-[#0038FF] mb-2">85%</p>
                  <p className="text-gray-600 text-sm">Menos retrabalho</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#0038FF] mb-2">3x</p>
                  <p className="text-gray-600 text-sm">Mais produtividade</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#0038FF] mb-2">100%</p>
                  <p className="text-gray-600 text-sm">Sob medida</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section className="py-32 bg-white">
        <div className="container-mib">
          <AnimateOnScroll animation="fade-in-up" className="mb-16">
            <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
              Serviços
            </span>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="text-4xl md:text-5xl font-bold text-black">
                O que fazemos
              </h2>
              <Link
                href="/servicos"
                className="text-[#0038FF] font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300"
              >
                Ver todos os serviços
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <AnimateOnScroll
                key={index}
                animation="fade-in-up"
                delay={index * 100}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  index={index}
                />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Section */}
      {/* <section className="py-32 bg-gray-50">
        <div className="container-mib">
          <AnimateOnScroll animation="fade-in-up" className="mb-16">
            <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
              Cases
            </span>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="text-4xl md:text-5xl font-bold text-black">
                Resultados reais
              </h2>
              <Link
                href="/cases"
                className="text-[#0038FF] font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300"
              >
                Ver todos os cases
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="space-y-8">
            {cases.map((caseItem, index) => (
              <AnimateOnScroll
                key={index}
                animation="fade-in-up"
                delay={index * 150}
              >
                <CaseCard
                  client={caseItem.client}
                  problem={caseItem.problem}
                  solution={caseItem.solution}
                  result={caseItem.result}
                  index={index}
                />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section> */}

      {/* Sobre Section */}
      <section className="py-32 bg-white">
        <div className="container-mib">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll animation="slide-in-left">
              <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                Sobre a MIB
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
                Visionária + Analítica
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Somos uma software house que entende processos, não apenas
                código. Combinamos visão estratégica com execução técnica
                impecável para entregar soluções que realmente transformam
                operações.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Nosso time é enxuto por escolha: preferimos profundidade a
                volume. Cada projeto recebe atenção total e dedicação integral.
              </p>
              <Button href="/sobre" variant="outline">
                Conheça nossa história
              </Button>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-in-right">
              <div className="relative h-full min-h-[500px]">
                {/* 3D Scene Background */}
                <div className="absolute inset-0 overflow-visible">
                  <Scene3D />
                </div>

                {/* MIB Branding Overlay */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg border border-gray-100 shadow-lg">
                    <h3 className="text-6xl md:text-7xl font-bold text-[#0038FF] mb-2">
                      MIB
                    </h3>
                    <p className="text-xl font-semibold text-black mb-6">
                      Make It Better
                    </p>
                    <div className="w-16 h-px bg-[#0038FF] mx-auto mb-6" />
                    <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                      Nossa missão é clara: melhorar. Melhorar seus processos,
                      melhorar sua tecnologia, melhorar seus resultados.
                      Cada projeto é uma oportunidade de transformar o bom em excepcional.
                    </p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#0038FF]/10 backdrop-blur-sm rounded-full z-[-1]" />
                <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-[#0038FF]/20 rounded-full z-[-1]" />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <ContactSection />
    </>
  );
}
