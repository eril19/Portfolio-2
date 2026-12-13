import { Briefcase } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { experiencesData } from "@/data/portfolioData";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="Career Journey"
          title="Experience that"
          highlight="speaks volumes."
          description="My professional path across data engineering, ETL pipeline automation, business intelligence, and full-stack web development."
          align="left"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            aria-hidden="true"
            className="timeline-glow absolute left-2 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent md:-translate-x-1/2"
          />

          {/* Experience Items */}
          <div className="space-y-10 sm:space-y-12">
            {experiencesData.map((exp, idx) => {
              const isLeftColumn = idx % 2 === 0;
              return (
                <Reveal key={`${exp.company}-${exp.period}`} delay={idx * 90}>
                  <div className="relative grid md:grid-cols-2 gap-8">
                    {/* Timeline Dot */}
                    <div
                      aria-hidden="true"
                      className="absolute left-2 md:left-1/2 top-6 w-3.5 h-3.5 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10"
                    >
                      {exp.current && (
                        <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                      )}
                    </div>

                    {/* Card Content */}
                    <div
                      className={`pl-9 md:pl-0 ${
                        isLeftColumn
                          ? "md:pr-14"
                          : "md:col-start-2 md:pl-14"
                      }`}
                    >
                      <div className="glass p-6 rounded-2xl border border-border-custom hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-300">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-mono text-primary font-medium">
                            {exp.period}
                          </span>
                          <div className="flex items-center gap-2">
                            {exp.type && (
                              <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-surface border border-border-custom text-muted-fg">
                                {exp.type}
                              </span>
                            )}
                            {exp.current && (
                              <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-primary/15 text-primary">
                                Current
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="text-xl font-semibold mt-3 text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-foreground/80 mt-1 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{exp.company}</span>
                        </p>

                        {exp.description && (
                          <p className="text-sm text-muted-fg mt-4 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-2 mt-4">
                          {exp.tech.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1 bg-surface border border-border-custom text-xs rounded-full text-muted-fg"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
