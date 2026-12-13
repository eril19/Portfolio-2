import { useCallback, useEffect, useState } from "react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { certificationsData } from "@/data/portfolioData";

const Certifications = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const total = certificationsData.length;
  const currentCert = certificationsData[activeIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, handleNext, handlePrev]);

  const handleCarouselKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="certifications"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between max-w-5xl mx-auto mb-12 gap-6">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold tracking-wider uppercase">
                Credentials Gallery
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight">
                Verified{" "}
                <span className="font-serif italic font-normal text-primary">
                  certifications.
                </span>
              </h2>
            </Reveal>
          </div>

          {/* Counter & Arrow Controls */}
          <Reveal delay={200} className="flex items-center gap-4">
            <span className="text-sm font-mono text-muted-fg">
              <strong className="text-foreground">
                {String(activeIndex + 1).padStart(2, "0")}
              </strong>{" "}
              / {String(total).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* MAIN GALLERY STAGE */}
        <div
          className="max-w-5xl mx-auto focus:outline-none"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          aria-roledescription="carousel"
          aria-label="Certifications showcase"
        >
          <div
            key={activeIndex}
            className="glass-strong rounded-3xl p-6 sm:p-8 border border-border-custom glow-border animate-fade-in"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* LEFT: Certificate Preview Image (6 cols) */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label={`Inspect ${currentCert.title} certificate`}
                  className="w-full group relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-border-custom cursor-zoom-in block text-left"
                >
                  <img
                    src={currentCert.image}
                    alt={currentCert.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  <div className="absolute bottom-4 right-4 px-3.5 py-2 rounded-full glass-strong text-xs font-medium text-foreground flex items-center gap-2 opacity-90 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to Inspect</span>
                  </div>
                </button>
              </div>

              {/* RIGHT: Certificate Details & Description (6 cols) */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      <Award className="w-3.5 h-3.5" />
                      Certified Credential
                    </span>
                    <span className="text-xs font-mono text-muted-fg px-3 py-1 rounded-full bg-surface border border-border-custom">
                      Issued {currentCert.date}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold leading-snug text-foreground">
                    {currentCert.title}
                  </h3>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      <span>{currentCert.issuer}</span>
                    </div>
                    {currentCert.credentialId && (
                      <p className="text-xs font-mono text-muted-fg pl-6">
                        Credential ID: {currentCert.credentialId}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-muted-fg leading-relaxed pt-1">
                    {currentCert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-custom/60 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {currentCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-surface text-xs font-medium rounded-full text-muted-fg border border-border-custom"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {currentCert.credentialUrl &&
                  currentCert.credentialUrl !== "#" ? (
                    <div>
                      <a
                        href={currentCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        <span>Verify Official Credential</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-fg">
                      Official verification available upon request.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* MINI THUMBNAIL STRIP */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {certificationsData.map((cert, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${cert.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative rounded-xl overflow-hidden border text-left transition-all duration-300 cursor-pointer w-20 sm:w-52 p-2 flex items-center gap-3 ${
                    isActive
                      ? "glass-strong border-primary ring-2 ring-primary/20"
                      : "glass border-border-custom opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full sm:w-12 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 hidden sm:block">
                    <p className="text-xs font-semibold truncate text-foreground">
                      {cert.title}
                    </p>
                    <p className="text-[11px] text-muted-fg truncate">
                      {cert.issuer}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentCert.title}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full glass-strong rounded-2xl p-3 border border-border-custom shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close preview"
              className="absolute -top-4 -right-4 p-2.5 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={currentCert.image}
              alt={currentCert.title}
              className="w-full max-h-[80vh] object-contain rounded-xl bg-surface"
            />

            <div className="px-3 py-3 flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-foreground">
                  {currentCert.title}
                </p>
                <p className="text-xs text-muted-fg">{currentCert.issuer}</p>
              </div>
              <span className="text-xs font-mono text-muted-fg">
                {currentCert.date}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
