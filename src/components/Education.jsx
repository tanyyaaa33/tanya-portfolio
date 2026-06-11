import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <AnimatedSection id="education" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="Education" />

        <AnimatedItem>
          <div className="warm-card mx-auto max-w-2xl p-8 md:p-10">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-[#c49a6c]/15 p-3 text-[#c49a6c]">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold italic text-[#3d2b1f] md:text-2xl">
                  {education.school}
                </h3>
                <p className="mt-1 text-lg text-[#7a6558]">{education.degree}</p>
                <p className="mt-1 text-base text-[#c49a6c]">
                  {education.started} – Expected {education.graduationYear}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {education.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#c49a6c]/40 bg-[#faf7f2] px-3 py-1 text-sm text-[#3d2b1f]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
