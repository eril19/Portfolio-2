import { Quote } from "lucide-react";
import { aboutHighlights, aboutStats, profileConfig } from "@/data/portfolioData";
import { Reveal } from "@/components/Reveal";
import profileImg from "@/assets/self.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold tracking-wider uppercase">
                About Me
              </span>
            </Reveal>

            {/* Profile Card Compact + Heading */}
            <Reveal delay={100}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                  <div className="absolute inset-0 rounded-2xl bg-primary/25 blur-xl" />
                  <div className="relative w-full h-full glass rounded-2xl p-1.5 glow-border">
                    <img
                      src={profileImg}
                      alt={profileConfig.fullName}
                      loading="lazy"
                      className="w-full h-full rounded-xl object-cover"
                    />
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight">
                  Engineering reliable data,{" "}
                  <span className="font-serif italic font-normal text-primary">
                    one pipeline at a time.
                  </span>
                </h2>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="text-muted-fg space-y-4 text-sm sm:text-base leading-relaxed">
                <p>
                  I&apos;m a Data Engineer with a strong foundation in database
                  administration, ETL orchestration, and full-stack web
                  development. My focus lies in bridging raw, fragmented data
                  sources with clean, dependable reporting systems.
                </p>
                <p>
                  In my day-to-day work, I build and maintain automated SSIS
                  packages, write performance-tuned T-SQL routines, and develop
                  Python scripts for operational SLA monitoring and alerting.
                </p>
                <p>
                  Having started my career in front-end development, I bring a
                  product-minded approach to data engineering—ensuring that
                  every dataset and dashboard is structured for clarity, speed,
                  and real-world usability.
                </p>
              </div>
            </Reveal>

            {/* Quick Stats Strip */}
            <Reveal delay={250}>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {aboutStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-xl px-4 py-3.5 border border-border-custom"
                  >
                    <p className="text-lg sm:text-xl font-bold text-primary tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-fg mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={300}>
              <blockquote className="relative font-medium italic text-foreground glass rounded-2xl p-6 glow-border text-base sm:text-lg">
                <Quote
                  aria-hidden="true"
                  className="w-6 h-6 text-primary/40 mb-2"
                />
                <p>
                  &ldquo;Great insights are only as trustworthy as the pipelines
                  behind them—automation and data integrity turn complexity into
                  clarity.&rdquo;
                </p>
              </blockquote>
            </Reveal>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-5">
            {aboutHighlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Reveal key={highlight.title} delay={(index + 1) * 90}>
                  <div className="h-full group glass p-6 rounded-2xl border border-border-custom hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-105 transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-muted-fg leading-relaxed">
                      {highlight.description}
                    </p>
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

export default About;
