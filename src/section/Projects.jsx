import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Layers,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { profileConfig, projectsData } from "@/data/portfolioData";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filterCategories = useMemo(() => {
    const groups = Array.from(
      new Set(projectsData.map((item) => item.filterGroup).filter(Boolean))
    );
    return ["All", ...groups];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter]);

  const selectedProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrevProject = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return prev === 0 ? filteredProjects.length - 1 : prev - 1;
    });
  }, [filteredProjects.length]);

  const handleNextProject = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return prev === filteredProjects.length - 1 ? 0 : prev + 1;
    });
  }, [filteredProjects.length]);

  const handleSelectFilter = (category) => {
    setActiveFilter(category);
    setSelectedIndex(null);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrevProject();
      if (e.key === "ArrowRight") handleNextProject();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrevProject, handleNextProject]);

  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects that"
          highlight="make an impact."
          description="A selection of my recent works, from ETL data pipelines and BI dashboards to web applications. Click any project to inspect its architecture and details."
          className="mb-10 sm:mb-12"
        />

        {/* Category Filter Tabs */}
        <Reveal delay={150}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2 mb-12"
          >
            {filterCategories.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === "All"
                  ? projectsData.length
                  : projectsData.filter((p) => p.filterGroup === category)
                      .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "glass text-muted-fg hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-surface text-muted-fg"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-7">
          {filteredProjects.map((item, idx) => {
            const ProjectIcon = item.icon || FolderKanban;
            const leadMetric = item.metrics?.[0];

            return (
              <Reveal key={item.id || item.title} delay={(idx % 4) * 90}>
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  aria-label={`Inspect ${item.title} case study`}
                  className="h-full group glass rounded-2xl overflow-hidden flex flex-col justify-between border border-border-custom hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative overflow-hidden aspect-video bg-surface">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="hidden dark:block absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-80" />

                      {/* Top Bar: Category Pill + Timeline */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        {item.category && (
                          <span className="px-3 py-1 rounded-full glass-strong text-[11px] font-medium text-foreground border border-border-custom">
                            {item.category}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-full glass-strong text-[11px] font-mono text-muted-fg border border-border-custom">
                          {item.timeline}
                        </span>
                      </div>

                      {/* Bottom Architectural Identity Strip */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl glass-strong border border-border-custom flex items-center justify-center text-primary shadow-md">
                            <ProjectIcon className="w-5 h-5" />
                          </div>
                          {leadMetric && (
                            <div className="px-3 py-1.5 rounded-xl glass-strong border border-border-custom">
                              <p className="text-[10px] uppercase tracking-wider text-muted-fg leading-none">
                                {leadMetric.label}
                              </p>
                              <p className="text-xs font-bold text-primary mt-0.5 leading-tight">
                                {leadMetric.value}
                              </p>
                            </div>
                          )}
                        </div>

                        <span className="px-3.5 py-2 rounded-full glass-strong text-xs font-semibold text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all flex items-center gap-1.5 shadow-md">
                          <span>Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-muted-fg group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>

                      <p className="text-muted-fg text-sm leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="px-6 pb-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border-custom text-muted-fg group-hover:border-primary/30 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* View All Button */}
        <Reveal delay={300} className="text-center mt-12">
          <AnimatedBorderButton
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="w-5 h-5" />
            Explore More on GitHub
          </AnimatedBorderButton>
        </Reveal>
      </div>

      {/* PROJECT DETAIL POP-UP MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl glass-strong rounded-3xl border border-border-custom shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            {/* Top Sticky Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom bg-card/85 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2.5 text-xs font-medium text-primary">
                <FolderKanban className="w-4 h-4" />
                <span>{selectedProject.category || "Project Case Study"}</span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close project details"
                className="p-2 rounded-full hover:bg-primary/10 text-muted-fg hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* Hero Banner & Title */}
              <div className="space-y-6">
                <div className="relative aspect-video max-h-[320px] w-full rounded-2xl overflow-hidden border border-border-custom bg-surface">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3
                      id="project-modal-title"
                      className="text-2xl sm:text-3xl font-bold text-foreground"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-muted-fg mt-1">
                      {selectedProject.role} • {selectedProject.timeline}
                    </p>
                  </div>

                  {/* External Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {selectedProject.link && selectedProject.link !== "#" && (
                      <Button
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    )}
                    {selectedProject.github &&
                      selectedProject.github !== "#" && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-full glass border border-border-custom hover:border-primary/50 text-xs font-semibold text-foreground hover:text-primary transition-all flex items-center gap-2"
                        >
                          <FaGithub className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    {(!selectedProject.link || selectedProject.link === "#") &&
                      (!selectedProject.github ||
                        selectedProject.github === "#") && (
                        <span className="px-3.5 py-1.5 rounded-full bg-surface border border-border-custom text-xs font-medium text-muted-fg flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-primary" />
                          <span>Internal / Enterprise Case Study</span>
                        </span>
                      )}
                  </div>
                </div>
              </div>

              {/* Key Metrics Strip */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {selectedProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 rounded-2xl bg-surface/80 border border-border-custom"
                    >
                      <p className="text-xs text-muted-fg">{metric.label}</p>
                      <p className="text-base sm:text-lg font-bold text-primary mt-1">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                  <div className="p-4 rounded-2xl bg-surface/80 border border-border-custom col-span-2 sm:col-span-1">
                    <p className="text-xs text-muted-fg">Primary Stack</p>
                    <p className="text-sm font-semibold text-foreground mt-1.5 truncate">
                      {selectedProject.tags.join(" • ")}
                    </p>
                  </div>
                </div>
              )}

              {/* Overview & Problem Statement */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-primary flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Project Overview</span>
                  </h4>
                  <p className="text-sm text-muted-fg leading-relaxed">
                    {selectedProject.overview || selectedProject.description}
                  </p>
                </div>

                {selectedProject.challenges && (
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-highlight flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Problem &amp; Challenge</span>
                    </h4>
                    <p className="text-sm text-muted-fg leading-relaxed">
                      {selectedProject.challenges}
                    </p>
                  </div>
                )}
              </div>

              {/* Key Highlights / Implementation */}
              {selectedProject.highlights &&
                selectedProject.highlights.length > 0 && (
                  <div className="space-y-3 p-5 rounded-2xl bg-surface/60 border border-border-custom">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Key Implementation &amp; Deliverables
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-muted-fg leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Tech Stack Badges */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-fg">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-surface border border-border-custom text-xs font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Modal Navigation Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-border-custom bg-card/85 backdrop-blur-md shrink-0">
              <button
                type="button"
                onClick={handlePrevProject}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-fg hover:text-primary transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Project</span>
              </button>

              <span className="text-xs font-mono text-muted-fg">
                {selectedIndex + 1} / {filteredProjects.length}
              </span>

              <button
                type="button"
                onClick={handleNextProject}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-fg hover:text-primary transition-colors cursor-pointer"
              >
                <span>Next Project</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
