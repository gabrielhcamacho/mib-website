import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    className?: string;
    fullWidth?: boolean;
}

export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    onClick,
    type = "button",
    disabled = false,
    className = "",
    fullWidth = false,
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#0038FF] focus:ring-offset-2";

    const variants = {
        primary:
            "bg-[#0038FF] text-white hover:bg-[#0030DD] hover:scale-[1.02] active:scale-[0.98]",
        secondary:
            "bg-black text-white hover:bg-gray-800 hover:scale-[1.02] active:scale-[0.98]",
        outline:
            "bg-transparent border-2 border-black text-black hover:bg-black hover:text-white hover:scale-[1.02] active:scale-[0.98]",
        ghost:
            "bg-transparent text-black hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98]",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const disabledStyles = "opacity-50 cursor-not-allowed pointer-events-none";
    const widthStyles = fullWidth ? "w-full" : "";

    const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? disabledStyles : ""
        } ${widthStyles} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedStyles}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedStyles}
        >
            {children}
        </button>
    );
}
