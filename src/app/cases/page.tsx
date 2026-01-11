import { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CaseCard from "@/components/CaseCard";
import Button from "@/components/Button";

export const metadata: Metadata = {
    title: "Cases | MIB - Make It Better",
    description: "Conheça os resultados reais que entregamos.",
};

const cases = [
    {
        client: "Transportadora Nacional",
        problem: "Sistema legado fragmentado causando 40% de retrabalho diário.",
        solution: "Plataforma unificada com gestão de frota e tracking em tempo real.",
        result: "Redução de 85% no retrabalho e economia de R$ 2.4M/ano",
    },
    {
        client: "Rede de Clínicas Premium",
        problem: "Agendamentos manuais gerando 35% de no-shows.",
        solution: "Sistema inteligente com confirmação automática via WhatsApp.",
        result: "No-shows reduzidos para 8% e NPS de 92",
    },
    {
        client: "Indústria Alimentícia",
        problem: "Falta de rastreabilidade na cadeia de produção.",
        solution: "Plataforma com QR codes e dashboards em tempo real.",
        result: "100% de conformidade e auditorias 70% mais rápidas",
    },
    {
        client: "Escritório de Advocacia",
        problem: "Controle de prazos processuais manual.",
        solution: "Sistema com captura automática e alertas inteligentes.",
        result: "Zero prazos perdidos em 18 meses",
    },
    {
        client: "E-commerce de Moda",
        problem: "Integrações frágeis causando erros de estoque.",
        solution: "Hub robusto conectando 8 canais de venda.",
        result: "99.5% de acurácia de estoque",
    },
    {
        client: "Construtora Regional",
        problem: "Gestão de obras fragmentada.",
        solution: "App mobile integrado a sistema web central.",
        result: "Obras entregues 20% mais rápido",
    },
];

export default function CasesPage() {
    return (
        <>
            <section className="pt-40 pb-20 bg-white">
                <div className="container-mib">
                    <AnimateOnScroll animation="fade-in-up" className="max-w-4xl">
                        <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                            Cases
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-8">
                            Resultados reais.
                            <span className="text-gray-400"> Problemas resolvidos.</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Cada projeto termina com resultados mensuráveis.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container-mib">
                    <div className="space-y-12">
                        {cases.map((c, i) => (
                            <AnimateOnScroll key={i} animation="fade-in-up" delay={100}>
                                <CaseCard {...c} index={i} />
                            </AnimateOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 bg-white">
                <div className="container-mib">
                    <AnimateOnScroll animation="scale-in">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                            <div className="text-center p-6 border border-gray-200">
                                <p className="text-4xl font-bold text-[#0038FF] mb-2">50+</p>
                                <p className="text-gray-600 text-sm">Projetos</p>
                            </div>
                            <div className="text-center p-6 border border-gray-200">
                                <p className="text-4xl font-bold text-[#0038FF] mb-2">98%</p>
                                <p className="text-gray-600 text-sm">Satisfação</p>
                            </div>
                            <div className="text-center p-6 border border-gray-200">
                                <p className="text-4xl font-bold text-[#0038FF] mb-2">R$15M</p>
                                <p className="text-gray-600 text-sm">Economizados</p>
                            </div>
                            <div className="text-center p-6 border border-gray-200">
                                <p className="text-4xl font-bold text-[#0038FF] mb-2">4.9</p>
                                <p className="text-gray-600 text-sm">Avaliação</p>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </section>

            <section className="py-32 bg-black text-white">
                <div className="container-mib text-center">
                    <AnimateOnScroll animation="scale-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Seu case pode ser o próximo.
                        </h2>
                        <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                            Vamos conversar sobre o seu desafio.
                        </p>
                        <Button href="/contato" variant="primary" size="lg">
                            Iniciar conversa
                        </Button>
                    </AnimateOnScroll>
                </div>
            </section>
        </>
    );
}
