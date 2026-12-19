import { useEffect, useState } from "react";
import {
  BookOpen,
  Eye,
  FileText,
  GraduationCap,
  ShieldAlert,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { educationData } from "@/data/portfolioData";

const Education = () => {
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    if (!activeDoc) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveDoc(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDoc]);

  const docImages = activeDoc
    ? (activeDoc.files || [activeDoc.file || activeDoc.image]).filter(Boolean)
    : [];

  return (
    <section id="education" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education &"
          highlight="credentials."
          description="Formal academic foundation supporting my work in data engineering, database architecture, and software development."
          className="mb-12"
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, idx) => (
            <Reveal key={idx} delay={100}>
              <div className="glass p-6 sm:p-8 rounded-2xl border border-border-custom hover:border-primary/40 transition-all duration-300 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-primary mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-muted-fg mt-1">
                        {edu.period} {edu.gpa && `• GPA: ${edu.gpa}`}
                      </p>
                    </div>
                  </div>

                  {/* Tombol View-Only Dokumen */}
                  {edu.documents && edu.documents.length > 0 && (
                    <div className="flex flex-wrap gap-2.5">
                      {edu.documents.map((doc) => (
                        <button
                          key={doc.label}
                          type="button"
                          onClick={() => setActiveDoc(doc)}
                          className="px-3.5 py-2 rounded-full glass-strong border border-border-custom hover:border-primary/50 text-xs font-medium text-foreground hover:text-primary transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-primary" />
                          <span>{doc.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <p className="text-sm text-muted-fg leading-relaxed">
                  {edu.description}
                </p>

                {/* Relevant Coursework */}
                {edu.relevantCourses && edu.relevantCourses.length > 0 && (
                  <div className="pt-4 border-t border-border-custom/60">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-fg mb-3 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      <span>Relevant Coursework</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantCourses.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full bg-surface border border-border-custom text-xs text-muted-fg"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN VIEW-ONLY DOCUMENT MODAL */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col animate-fade-in select-none"
        >
          {/* Top Full-Screen Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom bg-card/95 shrink-0">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-foreground">
              <FileText className="w-4 h-4 text-primary" />
              <span>{activeDoc.title}</span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px]">
                <ShieldAlert className="w-3 h-3" />
                View Only
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveDoc(null)}
              aria-label="Close full-screen viewer"
              className="px-3.5 py-1.5 rounded-full glass border border-border-custom hover:border-primary/50 text-xs font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Full-Screen Document Area */}
          <div className="relative flex-1 w-full bg-surface overflow-y-auto overflow-x-hidden">
            {activeDoc.type === "pdf" && activeDoc.file ? (
              <iframe
                src={`${activeDoc.file}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                title={activeDoc.title}
                className="w-full h-full border-0"
              />
            ) : (
              <div className="min-h-full w-full flex flex-col items-center gap-6 p-4 sm:p-8">
                {docImages.map((src, i) => (
                  <figure
                    key={`${src}-${i}`}
                    className="w-full max-w-4xl space-y-2"
                  >
                    {docImages.length > 1 && (
                      <p className="text-xs text-muted-fg text-center">
                        Page {i + 1} of {docImages.length}
                      </p>
                    )}
                    <img
                      src={src}
                      alt={`${activeDoc.title} - Page ${i + 1}`}
                      draggable={false}
                      className="w-full h-auto object-contain rounded-lg border border-border-custom pointer-events-none"
                    />
                  </figure>
                ))}
              </div>
            )}

            {/* Watermark Overlay Halus di Atas Layar */}
            <div className="pointer-events-none fixed inset-x-0 top-16 bottom-0 flex items-center justify-center overflow-hidden">
              <span className="text-foreground/10 text-2xl sm:text-4xl font-bold uppercase tracking-widest -rotate-12 whitespace-nowrap">
                Portfolio Preview Only • Muhammad Eril Fario
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
