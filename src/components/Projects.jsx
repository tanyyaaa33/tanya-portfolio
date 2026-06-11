import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { projects } from "../data/portfolio";
import { GitHubIcon } from "./SocialIcons";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="Selected Work" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedItem key={project.name} delay={index * 0.1}>
              <article className="warm-card flex h-full flex-col p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold italic text-[#3d2b1f]">
                  {project.name}
                </h3>
                <p className="mt-2 flex-grow text-[#7a6558]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#c49a6c]/45 bg-[#faf7f2] px-3 py-1 text-sm text-[#3d2b1f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-6 flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                        rel={
                          project.liveUrl.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c49a6c] transition-colors hover:text-[#3d2b1f]"
                      >
                        {project.liveLabel || "Live Demo"}
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c49a6c] transition-colors hover:text-[#3d2b1f]"
                      >
                        GitHub
                        <GitHubIcon size={14} />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </AnimatedItem>
          ))}
        </div>

        <p className="mt-10 text-center text-[#7a6558] italic">
          More projects coming soon...
        </p>
      </div>
    </AnimatedSection>
  );
}
