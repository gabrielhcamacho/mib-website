"use client";

import { useState, useEffect, useRef } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Button from "@/components/Button";

const steps = [
    {
        number: "01",
        title: "Diagnóstico profundo",
        description:
            "Começamos entendendo seu negócio em profundidade. Mapeamos processos, identificamos gargalos, entrevistamos usuários e documentamos requisitos.",
        duration: "1-2 semanas",
    },
    {
        number: "02",
        title: "Mapeamento de processos",
        description:
            "Desenhamos fluxos detalhados de como as coisas funcionam hoje e como deveriam funcionar. Validamos com sua equipe antes de seguir.",
        duration: "1 semana",
    },
    {
        number: "03",
        title: "Arquitetura",
        description:
            "Definimos a estrutura técnica da solução, escolhendo as tecnologias certas para cada necessidade e garantindo escalabilidade.",
        duration: "1-2 semanas",
    },
    {
        number: "04",
        title: "Desenvolvimento",
        description:
            "Construímos a solução em ciclos curtos, entregando valor incrementalmente. Você acompanha o progresso e valida cada entrega.",
        duration: "4-12 semanas",
    },
    {
        number: "05",
        title: "Testes",
        description:
            "Testamos exaustivamente cada funcionalidade, incluindo testes com usuários reais em ambiente controlado antes do lançamento.",
        duration: "1-2 semanas",
    },
    {
        number: "06",
        title: "Implementação",
        description:
            "Implantação gradual com treinamento da equipe, migração de dados e acompanhamento próximo para garantir adoção.",
        duration: "1-2 semanas",
    },
    {
        number: "07",
        title: "Suporte contínuo",
        description:
            "Após o lançamento, continuamos ao seu lado com suporte técnico, monitoramento e evoluções conforme necessário.",
        duration: "Contínuo",
    },
];

export default function ProcessosPage() {
    const [activeStep, setActiveStep] = useState(0);
    const timelineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!timelineRef.current) return;

            const timelineTop = timelineRef.current.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (timelineTop < windowHeight * 0.5) {
                const scrollProgress =
                    (windowHeight * 0.5 - timelineTop) /
                    (timelineRef.current.offsetHeight - windowHeight * 0.3);
                const newStep = Math.min(
                    Math.floor(scrollProgress * steps.length),
                    steps.length - 1
                );
                setActiveStep(Math.max(0, newStep));
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="pt-40 pb-20 bg-white">
                <div className="container-mib">
                    <AnimateOnScroll animation="fade-in-up" className="max-w-4xl">
                        <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                            Processos
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-8">
                            Do diagnóstico ao suporte.
                            <span className="text-gray-400"> Um processo transparente.</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Cada etapa é pensada para garantir que a solução final resolva
                            exatamente o que precisa ser resolvido, sem surpresas.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 bg-gray-50" ref={timelineRef}>
                <div className="container-mib">
                    {/* Desktop Timeline */}
                    <div className="hidden lg:block relative">
                        {/* Progress Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2">
                            <div
                                className="absolute top-0 left-0 w-full bg-[#0038FF] transition-all duration-500"
                                style={{
                                    height: `${((activeStep + 1) / steps.length) * 100}%`,
                                }}
                            />
                        </div>

                        {/* Steps */}
                        <div className="space-y-24">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className={`relative grid grid-cols-2 gap-16 items-center transition-opacity duration-500 ${index <= activeStep ? "opacity-100" : "opacity-40"
                                        }`}
                                >
                                    {/* Left Content (odd) / Right Content (even) */}
                                    <div
                                        className={`${index % 2 === 0 ? "text-right" : "order-2"}`}
                                    >
                                        <AnimateOnScroll
                                            animation={
                                                index % 2 === 0 ? "slide-in-left" : "slide-in-right"
                                            }
                                            delay={100}
                                        >
                                            <span className="text-7xl font-bold text-gray-100">
                                                {step.number}
                                            </span>
                                            <h3 className="text-2xl font-bold text-black mt-2 mb-4">
                                                {step.title}
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed">
                                                {step.description}
                                            </p>
                                            <p className="text-[#0038FF] text-sm font-medium mt-4">
                                                {step.duration}
                                            </p>
                                        </AnimateOnScroll>
                                    </div>

                                    {/* Center Dot */}
                                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <div
                                            className={`w-5 h-5 rounded-full border-4 transition-all duration-500 ${index <= activeStep
                                                    ? "bg-[#0038FF] border-[#0038FF]"
                                                    : "bg-white border-gray-300"
                                                }`}
                                        />
                                    </div>

                                    {/* Empty space for alternating layout */}
                                    <div className={index % 2 === 0 ? "order-2" : ""} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Timeline */}
                    <div className="lg:hidden relative pl-8">
                        {/* Progress Line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200">
                            <div
                                className="absolute top-0 left-0 w-full bg-[#0038FF] transition-all duration-500"
                                style={{
                                    height: `${((activeStep + 1) / steps.length) * 100}%`,
                                }}
                            />
                        </div>

                        {/* Steps */}
                        <div className="space-y-12">
                            {steps.map((step, index) => (
                                <div key={index} className="relative">
                                    {/* Dot */}
                                    <div className="absolute -left-8 top-0">
                                        <div
                                            className={`w-4 h-4 rounded-full border-4 transition-all duration-500 ${index <= activeStep
                                                    ? "bg-[#0038FF] border-[#0038FF]"
                                                    : "bg-white border-gray-300"
                                                }`}
                                        />
                                    </div>

                                    {/* Content */}
                                    <AnimateOnScroll animation="fade-in-up" delay={index * 50}>
                                        <span className="text-5xl font-bold text-gray-100">
                                            {step.number}
                                        </span>
                                        <h3 className="text-xl font-bold text-black mt-1 mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {step.description}
                                        </p>
                                        <p className="text-[#0038FF] text-sm font-medium mt-3">
                                            {step.duration}
                                        </p>
                                    </AnimateOnScroll>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="py-32 bg-white">
                <div className="container-mib">
                    <div className="max-w-4xl mx-auto text-center">
                        <AnimateOnScroll animation="scale-in">
                            <h2 className="text-4xl md:text-5xl font-bold text-black mb-8">
                                Transparência em cada etapa.
                            </h2>
                            <p className="text-xl text-gray-600 leading-relaxed mb-12">
                                Você participa ativamente de todo o processo. Sem surpresas, sem
                                entregas que não atendem. Construímos juntos, validamos juntos,
                                evoluímos juntos.
                            </p>
                        </AnimateOnScroll>

                        <AnimateOnScroll animation="fade-in-up" delay={200}>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                                <div>
                                    <p className="text-4xl font-bold text-[#0038FF] mb-2">8-16</p>
                                    <p className="text-gray-600">Semanas em média</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold text-[#0038FF] mb-2">7</p>
                                    <p className="text-gray-600">Etapas estruturadas</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold text-[#0038FF] mb-2">100%</p>
                                    <p className="text-gray-600">Transparente</p>
                                </div>
                            </div>
                        </AnimateOnScroll>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-black text-white">
                <div className="container-mib text-center">
                    <AnimateOnScroll animation="scale-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Pronto para começar?
                        </h2>
                        <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                            O primeiro passo é uma conversa. Sem compromisso, sem custo.
                            Queremos entender seu desafio.
                        </p>
                        <Button href="/contato" variant="primary" size="lg">
                            Agendar diagnóstico
                        </Button>
                    </AnimateOnScroll>
                </div>
            </section>
        </>
    );
}
