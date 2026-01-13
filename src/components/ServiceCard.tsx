"use client";

import { ReactNode } from "react";
import Link from "next/link";

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: ReactNode;
    index?: number;
}

export default function ServiceCard({
    title,
    description,
    icon,
    index = 0,
}: ServiceCardProps) {
    return (
        <Link
            href="/servicos"
            className="group relative bg-black text-white p-8 transition-all duration-500 hover:scale-[1.02] block"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Border overlay for hover effect */}
            <div className="absolute inset-0 border border-gray-800 transition-colors duration-500 group-hover:border-[#0038FF]" />

            {/* Content */}
            <div className="relative z-10">
                {icon && (
                    <div className="mb-6 text-gray-400 group-hover:text-[#0038FF] transition-colors duration-500">
                        {icon}
                    </div>
                )}

                <h3 className="text-xl font-semibold mb-4 group-hover:text-[#0038FF] transition-colors duration-500">
                    {title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>

                {/* Arrow indicator */}
                <div className="mt-6 flex items-center text-gray-600 group-hover:text-[#0038FF] transition-all duration-500">
                    <span className="text-sm font-medium mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Saiba mais
                    </span>
                    <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-500"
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

            {/* Glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0038FF]/5 to-transparent" />
            </div>
        </Link>
    );
}
