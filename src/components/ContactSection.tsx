"use client";

import { useState, FormEvent } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import emailjs from "@emailjs/browser";

interface ContactSectionProps {
    className?: string;
}

export default function ContactSection({ className = "" }: ContactSectionProps) {
    const [formState, setFormState] = useState({
        nome: "",
        empresa: "",
        email: "",
        telefone: "",
        descricao: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState("");

    const formatPhone = (value: string) => {
        // Escapes non-numeric characters
        const numbers = value.replace(/\D/g, "");

        // Limits to 11 digits (DDD + 9 digits)
        const limited = numbers.slice(0, 11);

        // Applies mask (XX) XXXXX-XXXX
        if (limited.length <= 2) return limited;
        if (limited.length <= 7) return `(${limited.slice(0, 2)}) ${limited.slice(2)}`;
        return `(${limited.slice(0, 2)}) ${limited.slice(2, 7)}-${limited.slice(7)}`;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        // Basic Phone Validation (must have at least 10 numbers - DDD + 8 digits)
        const rawPhone = formState.telefone.replace(/\D/g, "");
        if (rawPhone.length < 10) {
            setError("Por favor, insira um número de telefone válido com DDD.");
            setIsSubmitting(false);
            return;
        }

        try {
            // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
            // Sign up at https://www.emailjs.com/
            const SERVICE_ID = "service_toist1d";
            const TEMPLATE_ID = "template_jab1ajh";
            const PUBLIC_KEY = "IoDkX9ZZl9XXHqEFD";

            await emailjs.send(
                SERVICE_ID,
                TEMPLATE_ID,
                {
                    from_name: formState.nome,
                    from_email: formState.email,
                    phone: formState.telefone,
                    company: formState.empresa,
                    message: formState.descricao,
                    to_email: "ghenriquecamacho@gmail.com",
                },
                PUBLIC_KEY
            );

            setIsSubmitted(true);
        } catch (err: any) {
            console.error("Erro ao enviar email:", err);
            // More specific error message if it's the configuration error
            if (err.message && err.message.includes("Configuração de email pendente")) {
                setError(err.message);
            } else {
                setError(
                    "Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente ou entre em contato diretamente pelo email."
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        if (name === "telefone") {
            setFormState((prev) => ({
                ...prev,
                [name]: formatPhone(value),
            }));
        } else {
            setFormState((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const inputClasses = `w-full bg-transparent border-b-2 border-gray-300 py-4 text-lg
    focus:border-[#0038FF] focus:outline-none transition-colors duration-300
    placeholder:text-gray-400`;

    return (
        <section className={`py-32 bg-white ${className}`}>
            <div className="container-mib">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <AnimateOnScroll animation="slide-in-left">
                        <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4 block">
                            Contato
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-8">
                            Vamos melhorar
                            <br />seu negócio.
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-12">
                            Conte sobre seu desafio. Respondemos em até 24 horas úteis.
                        </p>

                        <div className="space-y-6 text-gray-600">
                            <div>
                                <p className="font-medium text-black mb-1">Email</p>
                                <a
                                    href="mailto:gabriel@makeitbetter.com.br"
                                    className="hover:text-[#0038FF] transition-colors"
                                >
                                    gabriel@makeitbetter.com.br
                                </a>
                            </div>
                            <div>
                                <p className="font-medium text-black mb-1">Telefone</p>
                                <a
                                    href="tel:+5547988265545"
                                    className="hover:text-[#0038FF] transition-colors"
                                >
                                    +55 47 98826-5545
                                </a>
                            </div>
                            <div>
                                <p className="font-medium text-black mb-1">Localização</p>
                                <p>Praia Brava, Itajai, SC - Brasil</p>
                            </div>
                        </div>
                    </AnimateOnScroll>

                    <AnimateOnScroll animation="slide-in-right">
                        {isSubmitted ? (
                            <div className="bg-gray-50 p-12 flex items-center justify-center min-h-[500px]">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-[#0038FF] rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg
                                            className="w-8 h-8 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-black mb-4">
                                        Mensagem enviada!
                                    </h3>
                                    <p className="text-gray-600">
                                        Entraremos em contato em até 24 horas úteis.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="bg-gray-50 p-8 md:p-12"
                            >
                                <div className="space-y-8">
                                    <div>
                                        <input
                                            type="text"
                                            name="nome"
                                            placeholder="Seu nome"
                                            required
                                            value={formState.nome}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="empresa"
                                            placeholder="Sua empresa"
                                            required
                                            value={formState.empresa}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Seu email"
                                            required
                                            value={formState.email}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            name="telefone"
                                            placeholder="Seu telefone (WhatsApp)"
                                            required
                                            value={formState.telefone}
                                            onChange={handleChange}
                                            className={inputClasses}
                                            maxLength={15}
                                        />
                                    </div>
                                    <div>
                                        <textarea
                                            name="descricao"
                                            placeholder="Descreva seu desafio ou necessidade..."
                                            required
                                            rows={4}
                                            value={formState.descricao}
                                            onChange={handleChange}
                                            className={`${inputClasses} resize-none`}
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="mt-6 p-4 bg-red-50 text-red-600 text-sm border-l-4 border-red-500">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`mt-12 w-full py-5 text-lg font-medium transition-all duration-300
                  ${isSubmitting
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-[#0038FF] hover:bg-[#0030DD] hover:scale-[1.02]"
                                        } text-white`}
                                >
                                    {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                                </button>
                            </form>
                        )}
                    </AnimateOnScroll>
                </div>
            </div>
        </section>
    );
}
