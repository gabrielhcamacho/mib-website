"use client";

import { useState, useEffect, useCallback, ReactNode } from "react";

interface Slide {
    id: string;
    content: ReactNode;
}

interface SlidePresentationProps {
    slides: Slide[];
    title?: string;
}

export default function SlidePresentation({
    slides,
    title = "Apresentação",
}: SlidePresentationProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
    }, [slides.length]);

    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
    }, []);

    const goToSlide = useCallback((index: number) => {
        setCurrentSlide(index);
    }, []);

    const toggleFullscreen = useCallback(async () => {
        try {
            const elem = document.documentElement;

            if (!document.fullscreenElement &&
                !(document as any).webkitFullscreenElement &&
                !(document as any).mozFullScreenElement) {
                // Enter fullscreen
                if (elem.requestFullscreen) {
                    await elem.requestFullscreen();
                } else if ((elem as any).webkitRequestFullscreen) {
                    await (elem as any).webkitRequestFullscreen();
                } else if ((elem as any).mozRequestFullScreen) {
                    await (elem as any).mozRequestFullScreen();
                }
            } else {
                // Exit fullscreen
                if (document.exitFullscreen) {
                    await document.exitFullscreen();
                } else if ((document as any).webkitExitFullscreen) {
                    await (document as any).webkitExitFullscreen();
                } else if ((document as any).mozCancelFullScreen) {
                    await (document as any).mozCancelFullScreen();
                }
            }
        } catch (err) {
            console.error('Fullscreen error:', err);
        }
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight" || e.key === " ") {
                e.preventDefault();
                nextSlide();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                prevSlide();
            } else if (e.key === "f" || e.key === "F") {
                toggleFullscreen();
            } else if (e.key === "Escape" && isFullscreen) {
                setIsFullscreen(false);
            }
        };

        const handleFullscreenChange = () => {
            const fullscreenElement = document.fullscreenElement ||
                (document as any).webkitFullscreenElement ||
                (document as any).mozFullScreenElement;
            setIsFullscreen(!!fullscreenElement);
        };

        window.addEventListener("keydown", handleKeyDown);
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
        document.addEventListener("mozfullscreenchange", handleFullscreenChange);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
            document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
            document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
        };
    }, [nextSlide, prevSlide, toggleFullscreen, isFullscreen]);

    return (
        <div className="relative w-full h-screen bg-white overflow-hidden print:h-auto print:overflow-visible">
            {/* Slides Container */}
            <div className="relative w-full h-full print:h-auto print:overflow-visible">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-500 ease-out print:relative print:inset-auto print:opacity-100 print:translate-x-0 print:block print:h-screen print:page-break-after-always ${index === currentSlide
                            ? "opacity-100 translate-x-0"
                            : index < currentSlide
                                ? "opacity-0 -translate-x-full"
                                : "opacity-0 translate-x-full"
                            }`}
                    >
                        {slide.content}
                    </div>
                ))}
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50 print:hidden">
                {/* Previous Button */}
                <button
                    onClick={prevSlide}
                    disabled={currentSlide === 0}
                    className="p-3 rounded-full bg-white/90 border border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-[#0038FF] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                    aria-label="Slide anterior"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Slide Indicators */}
                <div className="flex items-center gap-2 px-4 py-2 bg-white/90 rounded-full border border-gray-200 shadow-lg">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide
                                ? "bg-[#0038FF] w-6"
                                : "bg-gray-300 hover:bg-gray-400"
                                }`}
                            aria-label={`Ir para slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    disabled={currentSlide === slides.length - 1}
                    className="p-3 rounded-full bg-white/90 border border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-[#0038FF] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                    aria-label="Próximo slide"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Top Controls */}
            <div className="absolute top-6 right-6 flex items-center gap-4 z-50 print:hidden">
                {/* Slide Counter */}
                <div className="px-4 py-2 bg-white/90 rounded-full border border-gray-200 text-sm font-medium text-gray-600 shadow-lg">
                    {currentSlide + 1} / {slides.length}
                </div>

                {/* Fullscreen Button */}
                <button
                    onClick={toggleFullscreen}
                    className="p-3 rounded-full bg-white/90 border border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-[#0038FF] transition-all duration-300 shadow-lg"
                    aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
                >
                    {isFullscreen ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Keyboard Hints */}
            <div className="absolute bottom-8 right-6 text-xs text-gray-400 hidden md:block print:hidden">
                <span className="px-2 py-1 bg-gray-100 rounded mr-1">←</span>
                <span className="px-2 py-1 bg-gray-100 rounded mr-1">→</span>
                <span className="text-gray-400 mr-3">navegar</span>
                <span className="px-2 py-1 bg-gray-100 rounded mr-1">F</span>
                <span className="text-gray-400">tela cheia</span>
            </div>
        </div>
    );
}
