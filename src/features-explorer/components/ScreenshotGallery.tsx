import { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ScreenshotEntry } from "../types/featureExplorer.types";

interface ScreenshotGalleryProps {
  screenshots: ScreenshotEntry[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  if (!screenshots || screenshots.length === 0) return null;

  const current = screenshots[currentIndex] || screenshots[0];

  return (
    <div className="w-full">
      {/* Main Image Frame */}
      <div className="group relative rounded-xl overflow-hidden border border-ink/10 bg-navy-950 shadow-md">
        <img
          src={current.image}
          alt={current.title}
          className="w-full h-auto max-h-[380px] object-cover object-top transition duration-300 group-hover:scale-[1.02]"
        />

        {/* Overlay Controls */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="rounded-lg bg-navy-900/80 backdrop-blur-md p-1.5 text-white hover:bg-violet-600 transition shadow-sm"
              title="Expand Fullscreen"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          <div className="text-white">
            <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
              Verified Screen Capture
            </span>
            <p className="text-xs font-bold truncate">{current.title}</p>
          </div>
        </div>
      </div>

      {/* Multi-Screenshot Thumbnails Switcher */}
      {screenshots.length > 1 && (
        <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
          {screenshots.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`relative h-12 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition ${
                currentIndex === idx
                  ? "border-violet-600 shadow-xs ring-1 ring-violet-400"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={s.image}
                alt={s.title}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-md p-4 sm:p-6"
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white p-2"
              aria-label="Close Preview"
            >
              <X className="h-6 w-6" />
            </button>

            <img
              src={current.image}
              alt={current.title}
              className="rounded-xl max-h-[75vh] w-auto max-w-full object-contain shadow-2xl border border-white/10"
            />

            <div className="mt-3 text-center text-white">
              <h4 className="text-sm font-bold">{current.title}</h4>
              <p className="text-xs text-white/70 max-w-xl mx-auto mt-0.5">
                {current.description}
              </p>
            </div>

            {screenshots.length > 1 && (
              <div className="flex items-center gap-4 mt-3">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : screenshots.length - 1))
                  }
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs text-white/60">
                  {currentIndex + 1} of {screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => (prev < screenshots.length - 1 ? prev + 1 : 0))
                  }
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
