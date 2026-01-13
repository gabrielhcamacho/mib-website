import { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Button from "@/components/Button";
import Scene3DAbout from "@/components/Scene3DAbout";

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
                            <div className="relative h-full min-h-[500px]">
                                {/* 3D Scene Background */}
                                <div className="absolute inset-0 overflow-visible">
                                    <Scene3DAbout />
                                </div>

                                {/* MIB Branding Overlay */}
                                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8">
                                    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg border border-gray-100 shadow-lg max-w-md">
                                        <h3 className="text-6xl md:text-7xl font-bold text-[#0038FF] mb-2">
                                            MIB
                                        </h3>
                                        <p className="text-xl font-semibold text-black mb-6">
                                            Make It Better
                                        </p>
                                        <div className="w-16 h-px bg-[#0038FF] mx-auto mb-6" />
                                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                            Cada projeto recebe atenção exclusiva, como se fosse o único.
                                            Só conseguimos fazer melhor juntos! Passo a passo.
                                        </p>
                                        <p className="text-[#0038FF] font-semibold italic text-lg">
                                            Make it Better together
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
                            Time especializado, e dedicado
                        </h2>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            Preferimos profundidade a volume. Cada cliente recebe
                            dedicação integral, não fragmentos de tempo entre dezenas de projetos.
                            Rebendo atenção do CEO, desginers profissionais de UI e UX, analistas de negócios, e programadores
                            experientes.
                        </p>
                        <p className="text-lg text-gray-500">
                            Trabalhamos com poucos clientes simultaneamente para garantir
                            excelência em cada entrega.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            {/* Founder Section */}
            <section className="py-32 bg-gray-50">
                <div className="container-mib">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimateOnScroll animation="slide-in-left">
                            <div className="relative">
                                {/* Photo container */}
                                <div className="relative z-10">
                                    <img
                                        src="/gabriel-camacho.jpg"
                                        alt="Gabriel Camacho - Fundador da Make It Better"
                                        className="w-full aspect-[4/5] object-cover grayscale"
                                    />
                                </div>

                                {/* Decorative overlapping elements */}
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#0038FF] z-0" />
                                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[#0038FF] z-20" />
                                <div className="absolute top-1/2 -right-4 w-16 h-16 bg-[#0038FF]/20 rounded-full z-20" />
                            </div>
                        </AnimateOnScroll>

                        <AnimateOnScroll animation="slide-in-right">
                            <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                                O Fundador
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                                Gabriel Camacho
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Gabriel Camacho é empreendedor, desenvolvedor e fundador da Make it Better.
                                    Começou a trabalhar cedo com tecnologia, criando soluções práticas para problemas
                                    reais. Primeiro para si mesmo, depois para negócios locais e, em pouco tempo para empresas
                                    internacionais como a TCS, Excelon.
                                </p>
                                <p>
                                    Ao longo da carreira, liderou projetos de software, ajudou construtoras e redes
                                    imobiliárias a estruturarem operações digitais, desenvolveu sistemas completos
                                    do zero e ganhou experiência no que realmente importa: transformar ideias em
                                    produtos que funcionam no mundo real.
                                </p>
                                <p>
                                    Hoje, conduz a Make it Better com a mesma filosofia que marcou sua trajetória:
                                    tecnologia não é sobre &ldquo;funcionar&rdquo;, é sobre melhorar e facilitar a vida e o faturamento
                                    de quem usa. Sem complicar, sem firula.
                                </p>
                            </div>
                        </AnimateOnScroll>
                    </div>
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
