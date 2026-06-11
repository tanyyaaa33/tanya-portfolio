import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { skillGroups } from "../data/portfolio";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="Tech Stack" />

        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <AnimatedItem key={group.label} delay={groupIndex * 0.1}>
              <div className="warm-card p-6 md:p-8">
                <h3 className="font-display text-lg font-semibold italic text-[#c49a6c]">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#c49a6c]/40 bg-[#faf7f2] px-4 py-1.5 text-sm font-medium text-[#3d2b1f]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
