import { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Button from "@/components/Button";

export const metadata: Metadata = {
    title: "Serviços | MIB - Make It Better",
    description:
        "Sistemas sob medida, automação, integrações, dashboards e consultoria técnica. Construímos soluções que se adaptam à sua empresa.",
};

const services = [
    {
        title: "Sistemas internos sob medida",
        problem:
            "Ferramentas genéricas não atendem às necessidades específicas do seu negócio, forçando adaptações custosas.",
        solution:
            "Desenvolvemos sistemas completamente personalizados que refletem exatamente os seus processos e fluxos de trabalho.",
        result:
            "Aumento de eficiência operacional e eliminação de gambiarras e workarounds.",
        icon: (
            <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
            </svg>
        ),
    },
    {
        title: "Automação de processos",
        problem:
            "Tarefas repetitivas consomem tempo valioso da equipe e são propensas a erros humanos.",
        solution:
            "Automatizamos fluxos de trabalho completos, desde aprovações até geração de relatórios e notificações.",
        result:
            "Liberamos sua equipe para tarefas estratégicas e reduzimos erros operacionais.",
        icon: (
            <svg
                className="w-10 h-10"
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
        title: "Integrações complexas",
        problem:
            "Sistemas isolados geram retrabalho, dados inconsistentes e falta de visibilidade.",
        solution:
            "Conectamos seus sistemas existentes de forma inteligente, criando um ecossistema unificado e sincronizado.",
        result:
            "Dados consistentes, processos fluidos e eliminação de entrada manual duplicada.",
        icon: (
            <svg
                className="w-10 h-10"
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
    {
        title: "Apps internos",
        problem:
            "Equipes em campo ou remotas não têm acesso adequado às informações e ferramentas necessárias.",
        solution:
            "Desenvolvemos aplicativos mobile e web para uso interno, otimizados para cada contexto de uso.",
        result:
            "Maior produtividade, comunicação eficiente e dados em tempo real onde sua equipe precisa.",
        icon: (
            <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
            </svg>
        ),
    },
    {
        title: "Dashboards e BI",
        problem:
            "Decisões são tomadas com base em intuição ou dados desatualizados e fragmentados.",
        solution:
            "Criamos painéis de visualização e relatórios inteligentes que consolidam dados de múltiplas fontes.",
        result:
            "Decisões baseadas em dados, visibilidade em tempo real e identificação rápida de oportunidades.",
        icon: (
            <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
            </svg>
        ),
    },
    {
        title: "Consultoria técnica",
        problem:
            "Falta de expertise técnica interna para tomar decisões estratégicas sobre tecnologia.",
        solution:
            "Oferecemos consultoria especializada para avaliar sistemas, definir arquiteturas e planejar evoluções.",
        result:
            "Decisões técnicas fundamentadas, roadmap claro e redução de riscos em projetos.",
        icon: (
            <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
            </svg>
        ),
    },
];

export default function ServicosPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-40 pb-20 bg-white">
                <div className="container-mib">
                    <AnimateOnScroll animation="fade-in-up" className="max-w-4xl">
                        <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                            Serviços
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-8">
                            Construímos sistemas que se adaptam à sua empresa —
                            <span className="text-gray-400"> não o contrário.</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Cada solução é pensada para resolver problemas específicos do seu
                            negócio, com foco em eficiência e resultados mensuráveis.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container-mib">
                    <div className="space-y-12">
                        {services.map((service, index) => (
                            <AnimateOnScroll
                                key={index}
                                animation={index % 2 === 0 ? "slide-in-left" : "slide-in-right"}
                                delay={100}
                            >
                                <div className="bg-white p-8 md:p-12 border border-gray-200 hover:border-[#0038FF] transition-all duration-500 hover:shadow-lg">
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                        {/* Icon & Title */}
                                        <div className="lg:col-span-4">
                                            <div className="text-[#0038FF] mb-6">{service.icon}</div>
                                            <h2 className="text-2xl md:text-3xl font-bold text-black">
                                                {service.title}
                                            </h2>
                                        </div>

                                        {/* Problem, Solution, Result */}
                                        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                                            <div>
                                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 block">
                                                    O Problema
                                                </span>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {service.problem}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 block">
                                                    Nossa Solução
                                                </span>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {service.solution}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold uppercase tracking-wider text-[#0038FF] mb-3 block">
                                                    Resultado
                                                </span>
                                                <p className="text-black text-sm leading-relaxed font-medium">
                                                    {service.result}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-black text-white">
                <div className="container-mib text-center">
                    <AnimateOnScroll animation="scale-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Não encontrou o que procura?
                        </h2>
                        <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                            Conversamos sobre qualquer desafio tecnológico. Se podemos ajudar,
                            ajudamos. Se não, indicamos quem pode.
                        </p>
                        <Button href="/contato" variant="primary" size="lg">
                            Falar com especialista
                        </Button>
                    </AnimateOnScroll>
                </div>
            </section>
        </>
    );
}
