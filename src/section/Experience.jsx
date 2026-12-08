import React from "react";

const experiences = [
  {
    period: "2024 - Present",
    role: "Data Engineer",
    company: "PT. Asuransi Bri Life",
    desc: "",
    tech: ["SSIS", "Microsoft SQL Server", "Tableau", "Python", "Jupyter"],
    current: true,
  },
  {
    period: "2023 - 2024",
    role: "Front End Developer",
    company: "PT. Lawencon Internasional",
    desc: "",
    tech: ["SSIS", "PowerBI", "PostgreSQL", "AngularJS", "HTML", "CSS"],
    current: false,
  },
  {
    period: "2022 - 2023",
    role: "Programmer - Intern",
    company: "UPMA Jakarta Asset Management Center",
    desc: "",
    tech: ["Android Studio"],
    current: false,
  },
  {
    period: "2021 - 2022",
    role: "Front End Developer - Intern",
    company: "Jatis Mobile",
    desc: "",
    tech: ["Laravel", "HTML", "CSS", "Bootstrap 5", "Jupyter"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Experience that{" "}
            <span className="font-serif italic font-normal text-primary">
              {""} speaks volumes,
            </span>
          </h2>

          <p className="text-muted-fg aniamte-fade-in animation-delay-200">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut at ab
            molestias iure? Corrupti blanditiis nulla quis itaque commodi sed
            voluptas minus quas quibusdam doloremque? Deleniti, est! Voluptatem,
            at accusamus.
          </p>
        </div>

        {/* timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* experience items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                key={idx}
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                {/* timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                {exp.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"/>}
                </div>

                {/* content */}
                <div
                  className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 `}
                  >
                    <span className="text-sm text-primary font-medium ">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-fg">{exp.company}</p>
                    <p className="text-sm text-muted-fg mt-4">{exp.desc}</p>
                    <div
                      className={`flex felx-wrap gap-2 mt-4 ${idx % 2 === 0 ? "md:justify-end" : ""}`}
                    >
                      {exp.tech.map((item, idxtech) => (
                        <span
                          key={idxtech}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-fg"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
