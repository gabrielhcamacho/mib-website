"use client";

import SlidePresentation from "@/components/SlidePresentation";

const slides = [
    // Slide 1 - Capa
    {
        id: "capa",
        content: (
            <div className="h-full flex flex-col items-center justify-center px-8 bg-gradient-to-br from-white via-gray-50 to-white">
                <div className="text-center max-w-4xl">
                    <div className="mb-8">
                        <h1 className="text-7xl md:text-8xl font-bold text-[#0038FF] mb-4">MIB</h1>
                        <p className="text-xl md:text-2xl font-medium text-gray-600">Make It Better</p>
                    </div>
                    <div className="w-24 h-1 bg-[#0038FF] mx-auto mb-12" />
                    <h2 className="text-3xl md:text-5xl font-bold text-black mb-6 leading-tight">
                        Software sob Medida para<br />
                        <span className="text-[#0038FF]">Construtoras</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-500">
                        Proposta Comercial de Desenvolvimento
                    </p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-20 right-20 w-32 h-32 border-2 border-[#0038FF]/10 rounded-full" />
                <div className="absolute bottom-32 left-20 w-24 h-24 bg-[#0038FF]/5 rounded-full" />
            </div>
        ),
    },

    // Slide 2 - O Problema
    {
        id: "problema",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-gray-50">
                <div className="max-w-6xl w-full">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        O Desafio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 leading-tight">
                        Construtoras enfrentam <br />
                        <span className="text-gray-400">desafios complexos diariamente.</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                title: "Gestão de Obras Fragmentada",
                                desc: "Planilhas espalhadas, informações desatualizadas e dificuldade em acompanhar múltiplos projetos simultaneamente.",
                                icon: "📊"
                            },
                            {
                                title: "Controle Financeiro Manual",
                                desc: "Fluxo de caixa complexo, medições trabalhosas e dificuldade em prever custos e identificar desvios.",
                                icon: "💰"
                            },
                            {
                                title: "Comunicação Ineficiente",
                                desc: "Informações que não chegam a tempo, retrabalho por falta de alinhamento entre escritório e canteiro.",
                                icon: "📱"
                            },
                            {
                                title: "Documentação Desorganizada",
                                desc: "Contratos, projetos e documentos difíceis de localizar, gerando atrasos e riscos de conformidade.",
                                icon: "📁"
                            },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 border border-gray-200 hover:border-[#0038FF] transition-colors duration-300"
                            >
                                <span className="text-3xl mb-4 block">{item.icon}</span>
                                <h3 className="text-lg font-semibold text-black mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 3 - A Solução
    {
        id: "solucao",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-white">
                <div className="max-w-6xl w-full">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        A Solução
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
                        Software que entende<br />
                        <span className="text-[#0038FF]">o seu jeito de construir.</span>
                    </h2>
                    <p className="text-gray-600 text-lg mb-12 max-w-2xl">
                        Desenvolvemos sistemas personalizados que se adaptam aos seus processos,
                        não o contrário. Tecnologia que trabalha para você.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                number: "01",
                                title: "Diagnóstico Profundo",
                                desc: "Mapeamos todos os seus processos, identificamos gargalos e definimos prioridades antes de escrever qualquer código."
                            },
                            {
                                number: "02",
                                title: "Desenvolvimento Sob Medida",
                                desc: "Construímos uma solução que se encaixa perfeitamente na sua operação, integrando com o que você já usa."
                            },
                            {
                                number: "03",
                                title: "Implementação Gradual",
                                desc: "Implantação em fases, com treinamento e suporte contínuo para garantir adoção real da equipe."
                            },
                        ].map((pillar, index) => (
                            <div key={index} className="relative p-8 border-l-2 border-[#0038FF]">
                                <span className="text-6xl font-bold text-gray-100 absolute -top-4 left-4">
                                    {pillar.number}
                                </span>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-semibold text-black mb-4">{pillar.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{pillar.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 4 - Benefícios
    {
        id: "beneficios",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-gradient-to-br from-[#0038FF] to-[#0030DD]">
                <div className="max-w-6xl w-full text-white">
                    <span className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-4 block">
                        Resultados Concretos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
                        Transformação real<br />
                        <span className="text-white/70">na sua operação.</span>
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        {[
                            { value: "40%", label: "Redução de retrabalho" },
                            { value: "60%", label: "Menos tempo em relatórios" },
                            { value: "3x", label: "Agilidade nas decisões" },
                            { value: "100%", label: "Visibilidade das obras" },
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <p className="text-5xl md:text-6xl font-bold mb-2">{stat.value}</p>
                                <p className="text-white/70 text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            "Informações em tempo real de todas as obras",
                            "Controle financeiro preciso e automatizado",
                            "Documentação organizada e acessível",
                            "Comunicação fluída entre equipes",
                        ].map((benefit, index) => (
                            <div key={index} className="flex items-center gap-4 bg-white/10 p-4 rounded-lg">
                                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-white/90">{benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 5 - Serviços
    {
        id: "servicos",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-white">
                <div className="max-w-6xl w-full">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        Nossos Serviços
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 leading-tight">
                        Soluções completas<br />
                        <span className="text-gray-400">para sua construtora.</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Sistema de Gestão de Obras",
                                desc: "Acompanhamento completo de cronogramas, tarefas, equipes e materiais em tempo real.",
                            },
                            {
                                title: "Controle Financeiro",
                                desc: "Fluxo de caixa, orçamentos, medições e gestão de contratos em uma única plataforma.",
                            },
                            {
                                title: "App para Canteiro",
                                desc: "Aplicativo mobile para registros, fotos, diário de obra e comunicação com o escritório.",
                            },
                            {
                                title: "Portal do Cliente",
                                desc: "Plataforma para clientes acompanharem a evolução da obra com fotos e relatórios.",
                            },
                            {
                                title: "Integrações",
                                desc: "Conexão com ERPs, sistemas de RH, contabilidade e outras ferramentas já utilizadas.",
                            },
                            {
                                title: "Dashboards e BI",
                                desc: "Painéis de indicadores para acompanhar performance e tomar decisões baseadas em dados.",
                            },
                        ].map((service, index) => (
                            <div
                                key={index}
                                className="p-6 bg-gray-50 border border-gray-200 hover:border-[#0038FF] transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="w-10 h-10 bg-[#0038FF]/10 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-[#0038FF] font-bold">{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-black mb-2">{service.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 6 - Metodologia
    {
        id: "metodologia",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-gray-50">
                <div className="max-w-6xl w-full">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        Como Trabalhamos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 leading-tight">
                        Metodologia<br />
                        <span className="text-gray-400">comprovada.</span>
                    </h2>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200" />

                        <div className="space-y-8">
                            {[
                                {
                                    phase: "Fase 1",
                                    title: "Discovery",
                                    duration: "1-2 semanas",
                                    desc: "Imersão no seu negócio: entrevistas, mapeamento de processos e definição de escopo."
                                },
                                {
                                    phase: "Fase 2",
                                    title: "Planejamento",
                                    duration: "1 semana",
                                    desc: "Arquitetura da solução, definição de tecnologias e cronograma detalhado."
                                },
                                {
                                    phase: "Fase 3",
                                    title: "Desenvolvimento",
                                    duration: "8-16 semanas",
                                    desc: "Construção em sprints com entregas parciais, revisões e ajustes contínuos."
                                },
                                {
                                    phase: "Fase 4",
                                    title: "Implantação",
                                    duration: "2-4 semanas",
                                    desc: "Deploy, treinamento da equipe, migração de dados e acompanhamento inicial."
                                },
                            ].map((step, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row items-center gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                                        <span className="text-[#0038FF] text-sm font-semibold">{step.phase}</span>
                                        <h3 className="text-2xl font-bold text-black mb-2">{step.title}</h3>
                                        <p className="text-gray-500 text-sm mb-2">{step.duration}</p>
                                        <p className="text-gray-600">{step.desc}</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-[#0038FF] text-white flex items-center justify-center font-bold z-10">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 7 - Diferenciais
    {
        id: "diferenciais",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-white">
                <div className="max-w-6xl w-full">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        Por que a MIB
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 leading-tight">
                        Nossos<br />
                        <span className="text-gray-400">diferenciais.</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            {[
                                {
                                    title: "Foco no seu negócio",
                                    desc: "Não vendemos software de prateleira. Cada linha de código é pensada para resolver o SEU problema."
                                },
                                {
                                    title: "Time senior",
                                    desc: "Equipe experiente que já desenvolveu sistemas para grandes construtoras e incorporadoras."
                                },
                                {
                                    title: "Comunicação transparente",
                                    desc: "Você acompanha cada etapa do desenvolvimento com relatórios semanais e demos frequentes."
                                },
                            ].map((item, index) => (
                                <div key={index} className="flex gap-4 items-start">
                                    <div className="w-8 h-8 rounded-full bg-[#0038FF] text-white flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-black mb-1">{item.title}</h3>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 p-8 border border-gray-200">
                            <h3 className="text-2xl font-bold text-black mb-6">O que nos move</h3>
                            <blockquote className="text-xl text-gray-600 italic leading-relaxed mb-6">
                                "Acreditamos que tecnologia bem aplicada transforma negócios.
                                Nosso compromisso é entregar soluções que realmente funcionam no dia a dia."
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-[#0038FF] flex items-center justify-center text-white font-bold text-xl">
                                    M
                                </div>
                                <div>
                                    <p className="font-semibold text-black">Make It Better</p>
                                    <p className="text-sm text-gray-500">Software House</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },

    // Slide 8 - Próximos Passos
    {
        id: "proximos-passos",
        content: (
            <div className="h-full flex items-center justify-center px-8 md:px-16 bg-gradient-to-br from-white via-gray-50 to-white">
                <div className="max-w-4xl w-full text-center">
                    <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                        Próximos Passos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-tight">
                        Vamos começar a<br />
                        <span className="text-[#0038FF]">transformar sua operação?</span>
                    </h2>
                    <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
                        Agende uma conversa sem compromisso para entendermos suas necessidades
                        e apresentarmos uma proposta personalizada.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {[
                            { step: "1", title: "Conversa inicial", desc: "30 min para entender seus desafios" },
                            { step: "2", title: "Proposta detalhada", desc: "Escopo, prazo e investimento" },
                            { step: "3", title: "Início do projeto", desc: "Kickoff e primeiras entregas" },
                        ].map((item, index) => (
                            <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                                <div className="w-10 h-10 rounded-full bg-[#0038FF] text-white flex items-center justify-center font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="font-semibold text-black mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#0038FF] text-white p-8 rounded-lg">
                        <p className="text-2xl font-bold mb-4">Fale conosco</p>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <a href="mailto:contato@makeitbetter.com.br" className="flex items-center gap-2 hover:underline">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                contato@makeitbetter.com.br
                            </a>
                            <a href="https://makeitbetter.com.br" target="_blank" className="flex items-center gap-2 hover:underline">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                                makeitbetter.com.br
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
];

export default function PropostaConstrutora() {
    return (
        <SlidePresentation
            slides={slides}
            title="Proposta Comercial - Construtoras"
        />
    );
}
