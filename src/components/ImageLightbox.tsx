import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectScreenshot } from "../data/projectDetails";

interface ImageLightboxProps {
  images: ProjectScreenshot[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        onNavigate((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const activeImage = images[currentIndex];
  const hasMultiple = images.length > 1;

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot viewer: ${activeImage.label}`}
      onClick={onClose}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 lg:p-10"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-2.5 py-1 rounded-full bg-[#2E8B57]/20 border border-[#2E8B57]/50 text-[#A7D7B8] text-xs font-mono shrink-0">
            {currentIndex + 1} / {images.length}
          </span>
          <span className="text-sm sm:text-base font-semibold text-white truncate">
            {activeImage.label}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer shrink-0"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl flex items-center justify-center"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous screenshot"
            className="hidden sm:flex absolute left-3 lg:-left-14 z-10 p-2.5 rounded-full bg-gray-900/80 hover:bg-[#2E8B57] text-white border border-white/15 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-[#070d14] shadow-2xl">
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="w-full max-h-[72vh] object-contain mx-auto select-none"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next screenshot"
            className="hidden sm:flex absolute right-3 lg:-right-14 z-10 p-2.5 rounded-full bg-gray-900/80 hover:bg-[#2E8B57] text-white border border-white/15 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {/* Caption & Mobile Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl mt-4 flex flex-col items-center gap-3 text-center"
      >
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          {activeImage.caption}
        </p>

        {hasMultiple && (
          <div className="flex sm:hidden items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/15 text-xs font-mono cursor-pointer"
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/15 text-xs font-mono cursor-pointer"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        )}

        <span className="hidden sm:inline text-[11px] font-mono text-gray-400">
          Use ← / → arrow keys to navigate • Press Esc to close
        </span>
      </div>
    </div>
  );
}
