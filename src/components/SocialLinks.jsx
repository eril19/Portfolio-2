import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { profileConfig } from "@/data/portfolioData";

const DEFAULT_LINKS = [
  { icon: FaGithub, href: profileConfig.githubUrl, label: "GitHub" },
  { icon: FaLinkedin, href: profileConfig.linkedinUrl, label: "LinkedIn" },
  // { icon: IoLogoInstagram, href: profileConfig.instagramUrl, label: "Instagram" },
];

export const SocialLinks = ({
  includeInstagram = true,
  iconClassName = "w-4 h-4",
  itemClassName = "p-2.5 rounded-full glass text-muted-fg hover:text-primary hover:bg-primary/10 transition-colors",
  className = "flex items-center gap-2",
}) => {
  const links = includeInstagram
    ? DEFAULT_LINKS
    : DEFAULT_LINKS.filter((item) => item.label !== "Instagram");

  return (
    <div className={className}>
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={itemClassName}
          >
            <Icon className={iconClassName} />
          </a>
        );
      })}
    </div>
  );
};
