import Button from "@/components/Button";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { ParticleBackground } from "@/components/ParticleBackground";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowRight, Download } from "lucide-react";
import profileImg from "@/assets/potrait.png";
import { profileConfig, techSkills } from "@/data/portfolioData";

const pillars = [
  { top: "Data", bottom: "Engineer" },
  { top: "Pipeline", bottom: "Architect" },
  { top: "SQL & ETL", bottom: "Optimizer" },
  { top: "Insight", bottom: "Storyteller" },
];

const HeroNew = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-10">
      {/* Subtle Editorial Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] pointer-events-none opacity-60"
      />

      {/* Interactive Constellation Particles */}
      <ParticleBackground particleCount={50} />

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-primary/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* MAIN EDITORIAL GRID */}
      <div className="container mx-auto px-6 relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Giant Stacked Name & Intro (7 cols) */}
          <div className="lg:col-span-7 space-y-7">
            {/* Status Pill */}
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2.5 py-1.5 px-4 rounded-full glass text-xs sm:text-sm text-foreground/90 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {profileConfig.availability}
              </span>
            </div>

            {/* Giant Stacked Typography */}
            <div className="animate-fade-in animate-delay-100">
              <h1 className="text-6xl sm:text-8xl xl:text-[120px] font-bold tracking-tighter leading-[0.88] text-foreground select-none">
               Muhammad Eril
                <span className="block text-primary glow-text">Fario.</span>
              </h1>
            </div>

            {/* Sub-headline & Bio */}
            <div className="space-y-4 max-w-lg animate-fade-in animate-delay-200">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-foreground">
                Engineering Resilient Pipelines{" "}
                <span className="font-serif italic font-normal text-primary">
                  That Connect Data
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted-fg leading-relaxed">
                I build automated ETL workflows, high-performance SQL Server
                architectures, and proactive monitoring systems that turn raw
                data into clear, actionable intelligence.
              </p>
            </div>

            {/* CTA & Socials */}
            <div className="flex flex-wrap items-center gap-4 pt-1 animate-fade-in animate-delay-300">
              <Button href="#projects">
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Button>

              <AnimatedBorderButton
                href={profileConfig.cvUrl}
                download={profileConfig.cvFileName}
              >
                <Download className="w-4 h-4" />
                Download CV
              </AnimatedBorderButton>

              <SocialLinks className="flex items-center gap-2 ml-0 sm:ml-1" />
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Portrait + Overlapping Corner Labels (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end animate-fade-in animate-delay-200">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] py-6 px-4">
              {/* Top-Right Overlapping Label */}
              <div className="absolute -top-2 right-0 z-20 text-right pointer-events-none">
                <span className="block text-xl sm:text-2xl font-bold tracking-tight leading-none text-foreground">
                  Data
                </span>
                <span className="block text-xl sm:text-2xl font-bold tracking-tight leading-tight text-primary">
                  Engineer
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl glass p-2 glow-border group">
                <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-surface">
                  <img
                    src={profileImg}
                    alt={profileConfig.fullName}
                    className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  {/* Subtle Tint Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
                </div>
              </div>

              {/* Bottom-Left Overlapping Label */}
              <div className="absolute bottom-1 left-0 z-20 glass-strong px-4 py-2.5 rounded-xl border border-border-custom shadow-lg">
                <span className="block text-lg sm:text-xl font-bold tracking-tight leading-none text-foreground">
                  ETL
                </span>
                <span className="block text-lg sm:text-xl font-bold tracking-tight leading-tight text-primary">
                  Developer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-COLUMN EDITORIAL PILLARS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 mt-12 border-t border-border-custom/60 animate-fade-in animate-delay-300">
          {pillars.map((pillar) => (
            <div key={pillar.top} className="group">
              <p className="text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                {pillar.top}
              </p>
              <p className="text-sm sm:text-base font-medium text-muted-fg leading-snug">
                {pillar.bottom}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM TECH STRIP */}
      <div className="container mx-auto px-6 relative z-10 pt-10 animate-fade-in animate-delay-400">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                aria-hidden={loopIndex === 1}
                className="flex shrink-0 items-center"
              >
                {techSkills.map((skill) => (
                  <div
                    key={`${loopIndex}-${skill}`}
                    className="flex-shrink-0 px-7 py-2 flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
                    <span className="text-base sm:text-lg font-bold tracking-tight text-foreground/75 hover:text-primary transition-colors cursor-default">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroNew;
