import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { profileConfig } from "@/data/portfolioData";

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-custom py-10 bg-card/50">
      <div className="container mx-auto px-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a
            href="#"
            className="text-lg font-bold tracking-tight hover:text-primary transition-colors"
          >
            {profileConfig.shortName}
            <span className="text-primary">.</span>
          </a>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-fg"
          >
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <SocialLinks
              includeInstagram={false}
              itemClassName="p-2 rounded-full bg-surface border border-border-custom text-muted-fg hover:text-primary hover:border-primary/40 transition-colors"
            />
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="p-2 rounded-full bg-surface border border-border-custom text-muted-fg hover:text-primary hover:border-primary/40 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-border-custom/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-fg">
          <p>
            © {currentYear}{" "}
            <span className="text-foreground font-medium">
              {profileConfig.fullName}
            </span>
            . All rights reserved.
          </p>
          <p>Engineered with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
