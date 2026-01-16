import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "MIB | Make It Better - Software sob medida",
    description: "Software sob medida que elimina fricção e traz alívio imediato às operações da sua empresa. Sistemas personalizados, integrações e automação.",
    keywords: ["software sob medida", "sistemas empresariais", "automação", "integrações", "desenvolvimento de software"],
    authors: [{ name: "Make It Better" }],
    openGraph: {
        title: "MIB | Make It Better - Software sob medida",
        description: "Software sob medida que elimina fricção e traz alívio imediato às operações da sua empresa.",
        type: "website",
        locale: "pt_BR",
    },
};

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
