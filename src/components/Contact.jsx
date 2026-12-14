import { useState } from "react";
import { Mail, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { site } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Note from ${formData.name || "your portfolio"}`,
    );
    const body = encodeURIComponent(
      `${formData.message}\n\n${formData.name}\n${formData.email}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatedSection id="contact" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          title="Let's Connect"
          subtitle="Open to SWE internships for May–June 2027."
        />

        <AnimatedItem>
          <form onSubmit={handleSubmit} className="warm-card p-6 md:p-8">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-[#3d2b1f]"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-xl border border-[#c49a6c]/30 bg-[#faf7f2] px-4 py-3 text-[#3d2b1f] placeholder-[#7a6558]/60 outline-none transition-colors focus:border-[#c49a6c] focus:ring-1 focus:ring-[#c49a6c]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-[#3d2b1f]"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  required
                  className="w-full rounded-xl border border-[#c49a6c]/30 bg-[#faf7f2] px-4 py-3 text-[#3d2b1f] placeholder-[#7a6558]/60 outline-none transition-colors focus:border-[#c49a6c] focus:ring-1 focus:ring-[#c49a6c]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-[#3d2b1f]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="What role or team is this about?"
                  required
                  className="w-full resize-none rounded-xl border border-[#c49a6c]/30 bg-[#faf7f2] px-4 py-3 text-[#3d2b1f] placeholder-[#7a6558]/60 outline-none transition-colors focus:border-[#c49a6c] focus:ring-1 focus:ring-[#c49a6c]/30"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send size={16} />
                Send Message
              </button>
            </div>
          </form>
        </AnimatedItem>

        <AnimatedItem delay={0.15}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-[#7a6558] transition-colors hover:text-[#3d2b1f]"
            >
              <Mail size={16} className="text-[#c49a6c]" />
              {site.email}
            </a>

            <div className="flex items-center gap-3">
              <a
                href={site.links.linkedin}
                aria-label="LinkedIn"
                className="rounded-full p-2 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
              >
                <LinkedInIcon />
              </a>
              <a
                href={site.links.github}
                aria-label="GitHub"
                className="rounded-full p-2 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
              >
                <GitHubIcon />
              </a>
            </div>
          </div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
