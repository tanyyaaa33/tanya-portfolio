import { site } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-[#c49a6c]/20 px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-[#7a6558]">
          Designed &amp; Built by {site.name} © 2025
        </p>
        <div className="flex items-center gap-3">
          <a
            href={site.links.github}
            aria-label="GitHub"
            className="rounded-full p-2 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={site.links.linkedin}
            aria-label="LinkedIn"
            className="rounded-full p-2 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
          >
            <LinkedInIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
