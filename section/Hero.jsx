import { useMemo } from "react";
import Button from "@/components/Button";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import heroLightImg from "@/assets/hero-light-mode-alt.png";
import heroDarkImg from "@/assets/hero-dark-mode.png";
import potraitImg from "@/assets/potrait.png";
import { legacyTechSkills, profileConfig } from "@/data/portfolioData";

const Hero = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        top: `${(i * 37) % 100}%`,
        left: `${(i * 61) % 100}%`,
        duration: `${15 + (i % 15)}s`,
        delay: `${(i % 5) * 0.8}s`,
      })),
    []
  );

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src={heroLightImg}
          alt="Hero banner light"
          className="w-full h-full object-cover opacity-40 block dark:hidden transition-opacity duration-500"
        />
        <img
          src={heroDarkImg}
          alt="Hero banner dark"
          className="w-full h-full object-cover opacity-40 hidden dark:block transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/15 via-background/60 to-background" />
      </div>

      {/* FLOATING DOTS */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        {particles.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60 bg-primary"
            style={{
              top: dot.top,
              left: dot.left,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="container mx-auto px-6 relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full glass text-sm text-primary font-medium">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                {profileConfig.role}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animate-delay-100">
                From
                <span className="text-primary glow-text"> raw data</span>
                <br /> to <br />
                <span className="text-primary glow-text">
                  refined insights,
                </span>
                <br />
                <span className="font-serif italic font-normal">
                  seamlessly.
                </span>
              </h1>
              <p className="text-lg text-muted-fg max-w-lg animate-fade-in animate-delay-200">
                Hi, I&apos;m {profileConfig.brandName} – a data engineer
                specializing in Python, SQL, and ETL automation. I build robust
                data pipelines and turn raw numbers into clear, impactful
                insights through visual reporting.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 animate-fade-in animate-delay-300">
              <Button href="#contact">
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </Button>

              <AnimatedBorderButton
                href={profileConfig.cvUrl}
                download={profileConfig.cvFileName}
              >
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex items-center gap-4 animate-fade-in animate-delay-400">
              <span className="text-sm text-muted-fg">Follow Me:</span>
              <SocialLinks
                iconClassName="w-5 h-5"
                itemClassName="text-muted-fg hover:bg-primary/10 hover:text-primary p-2.5 rounded-full glass transition-all duration-200"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative animate-fade-in animate-delay-300">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src={potraitImg}
                  alt={profileConfig.fullName}
                  className="w-full aspect-[4/5] rounded-2xl object-cover"
                />

                {/* FLOATING BADGE: STATUS */}
                <div className="absolute -bottom-4 -right-4 glass-strong rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-medium">Open to Work</span>
                  </div>
                </div>

                {/* FLOATING BADGE: STATS */}
                <div className="absolute -top-4 -left-4 glass-strong rounded-xl px-4 py-3 animate-float">
                  <div className="text-2xl font-bold text-primary">3+</div>
                  <div className="text-xs text-muted-fg">
                    Years of Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SKILLS MARQUEE */}
        <div className="mt-20 animate-fade-in animate-delay-600">
          <p className="text-sm text-muted-fg mb-6 text-center uppercase tracking-wider">
            Tech Stack &amp; Tools
          </p>
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  aria-hidden={loopIndex === 1}
                  className="flex shrink-0"
                >
                  {legacyTechSkills.map((skill) => (
                    <div
                      className="flex-shrink-0 px-8 py-4"
                      key={`${loopIndex}-${skill}`}
                    >
                      <span className="text-xl font-semibold text-muted-fg/60 hover:text-primary transition-colors cursor-default">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animate-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-fg hover:text-primary transition-colors"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
