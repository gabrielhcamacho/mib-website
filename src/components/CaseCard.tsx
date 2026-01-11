"use client";

import Image from "next/image";

interface CaseCardProps {
    client: string;
    problem: string;
    solution: string;
    result: string;
    image?: string;
    index?: number;
}

export default function CaseCard({
    client,
    problem,
    solution,
    result,
    image,
    index = 0,
}: CaseCardProps) {
    return (
        <div
            className="group flex flex-col lg:flex-row bg-white border border-gray-200 transition-all duration-500 hover:border-[#0038FF] hover:shadow-2xl hover:shadow-[#0038FF]/5"
            style={{ animationDelay: `${index * 150}ms` }}
        >
            {/* Image Section */}
            <div className="lg:w-2/5 relative overflow-hidden bg-gray-100">
                {image ? (
                    <Image
                        src={image}
                        alt={client}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="aspect-video lg:aspect-auto lg:h-full w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <div className="w-16 h-16 border-2 border-gray-300 rounded-lg flex items-center justify-center">
                            <svg
                                className="w-8 h-8 text-gray-400"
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
                        </div>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                {/* Client Name */}
                <span className="text-[#0038FF] text-sm font-semibold uppercase tracking-wider mb-4">
                    {client}
                </span>

                {/* Problem */}
                <div className="mb-6">
                    <span className="text-gray-500 text-xs uppercase tracking-wider block mb-2">
                        Desafio
                    </span>
                    <p className="text-black text-lg font-medium leading-snug">
                        {problem}
                    </p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                    <span className="text-gray-500 text-xs uppercase tracking-wider block mb-2">
                        Solução
                    </span>
                    <p className="text-gray-600 text-sm leading-relaxed">{solution}</p>
                </div>

                {/* Result */}
                <div className="pt-6 border-t border-gray-100">
                    <span className="text-gray-500 text-xs uppercase tracking-wider block mb-2">
                        Resultado
                    </span>
                    <p className="text-[#0038FF] font-semibold">{result}</p>
                </div>

                {/* Read More Link */}
                <div className="mt-8 flex items-center text-black group-hover:text-[#0038FF] transition-colors duration-300">
                    <span className="text-sm font-medium mr-2">Ver case completo</span>
                    <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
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
                </div>
            </div>
        </div>
    );
}
