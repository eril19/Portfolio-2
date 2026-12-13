import { useState } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { profileConfig } from "@/data/portfolioData";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profileConfig.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${profileConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="data-driven."
          description="Have a data engineering project, ETL pipeline challenge, or opportunity to discuss? Feel free to reach out."
        />

        <div className="grid lg:grid-cols-5 gap-8 sm:gap-10 max-w-5xl mx-auto">
          {/* Left Info Column (2 cols) */}
          <Reveal delay={150} className="lg:col-span-2 space-y-6">
            <div className="glass p-6 rounded-2xl border border-border-custom space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Contact Details
                  </h3>
                  <p className="text-sm text-muted-fg leading-relaxed">
                    I&apos;m open to discussing data engineering roles, ETL
                    automation architecture, and BI dashboard projects.
                  </p>
                </div>

                {/* Email Copy Card */}
                <div className="p-4 rounded-xl bg-surface border border-border-custom flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs text-muted-fg">Email</p>
                      <a
                        href={`mailto:${profileConfig.email}`}
                        className="text-sm font-medium truncate hover:text-primary transition-colors block"
                      >
                        {profileConfig.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg hover:bg-primary/10 text-muted-fg hover:text-primary transition-colors cursor-pointer shrink-0"
                    title={copied ? "Copied!" : "Copy Email"}
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 px-1">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-fg">Location</p>
                    <p className="text-sm font-medium">
                      {profileConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-border-custom flex items-center gap-3">
                <a
                  href={profileConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-surface border border-border-custom hover:border-primary/50 flex items-center justify-center gap-2 text-sm font-medium text-muted-fg hover:text-primary transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-surface border border-border-custom hover:border-primary/50 flex items-center justify-center gap-2 text-sm font-medium text-muted-fg hover:text-primary transition-all"
                >
                  <FaLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Form Column (3 cols) */}
          <Reveal delay={250} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass p-6 sm:p-8 rounded-2xl border border-border-custom space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-foreground block"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border-custom text-foreground placeholder:text-muted-fg/50 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-foreground block"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border-custom text-foreground placeholder:text-muted-fg/50 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-foreground block"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-border-custom text-foreground placeholder:text-muted-fg/50 focus:outline-none focus:border-primary transition-colors text-sm resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Button type="submit">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>

                <div aria-live="polite" className="text-xs font-medium">
                  {submitted && (
                    <span className="text-primary animate-fade-in">
                      Opening your email client...
                    </span>
                  )}
                  {!submitted && copied && (
                    <span className="text-emerald-600 dark:text-emerald-400 animate-fade-in">
                      Email copied to clipboard!
                    </span>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
