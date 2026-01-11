import { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Button from "@/components/Button";

export const metadata: Metadata = {
    title: "Sobre | MIB - Make It Better",
    description: "Somos uma software house que entende processos, não apenas código.",
};

const values = [
    {
        title: "Precisão",
        description: "Cada linha de código, cada decisão de design, cada entrega. Fazemos o certo, não o rápido.",
    },
    {
        title: "Clareza",
        description: "Comunicação transparente, documentação impecável, processos compreensíveis.",
    },
    {
        title: "Evolução contínua",
        description: "Nunca paramos de aprender. Tecnologia muda, e evoluímos junto.",
    },
];

export default function SobrePage() {
    return (
        <>
            <section className="pt-40 pb-20 bg-white">
                <div className="container-mib">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimateOnScroll animation="slide-in-left">
                            <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                                Sobre a MIB
                            </span>
                            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-8">
                                Somos uma software house que entende processos,
                                <span className="text-gray-400"> não apenas código.</span>
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                Combinamos visão estratégica com execução técnica para
                                entregar soluções que transformam operações.
                            </p>
                        </AnimateOnScroll>

                        <AnimateOnScroll animation="slide-in-right">
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-8xl font-bold text-[#0038FF]">MIB</p>
                                        <p className="text-gray-500 text-xl mt-4">Make It Better</p>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#0038FF]" />
                                <div className="absolute -top-6 -left-6 w-16 h-16 border-2 border-[#0038FF]" />
                            </div>
                        </AnimateOnScroll>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-gray-50">
                <div className="container-mib">
                    <AnimateOnScroll animation="fade-in-up" className="max-w-3xl mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                            Nossa filosofia
                        </h2>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Acreditamos que tecnologia deve servir ao negócio, não o
                            contrário. Por isso, começamos entendendo profundamente cada
                            operação antes de escrever uma única linha de código.
                        </p>
                    </AnimateOnScroll>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <AnimateOnScroll key={index} animation="fade-in-up" delay={index * 100}>
                                <div className="bg-white p-8 border-l-2 border-[#0038FF]">
                                    <h3 className="text-xl font-bold text-black mb-4">{value.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 bg-white">
                <div className="container-mib">
                    <AnimateOnScroll animation="fade-in-up" className="max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                            Time enxuto, por escolha
                        </h2>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            Preferimos profundidade a volume. Nosso time é pequeno porque
                            valorizamos atenção total a cada projeto. Cada cliente recebe
                            dedicação integral, não fragmentos de tempo entre dezenas de projetos.
                        </p>
                        <p className="text-lg text-gray-500">
                            Trabalhamos com poucos clientes simultaneamente para garantir
                            excelência em cada entrega.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            <section className="py-32 bg-black text-white">
                <div className="container-mib text-center">
                    <AnimateOnScroll animation="scale-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Vamos construir algo juntos?
                        </h2>
                        <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                            Se você valoriza qualidade, transparência e resultados reais,
                            vamos conversar.
                        </p>
                        <Button href="/contato" variant="primary" size="lg">
                            Entrar em contato
                        </Button>
                    </AnimateOnScroll>
                </div>
            </section>
        </>
    );
}
