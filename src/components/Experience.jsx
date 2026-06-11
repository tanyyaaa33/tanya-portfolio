import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="Experience" />

        <div className="space-y-6">
          {experience.map((item, index) => (
            <AnimatedItem key={item.company} delay={index * 0.1}>
              <div className="warm-card p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-[#c49a6c]/15 p-3 text-[#c49a6c]">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold italic text-[#3d2b1f]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-lg font-medium text-[#c49a6c]">
                      {item.company}
                    </p>
                    <p className="mt-1 text-sm text-[#7a6558]">
                      {item.period} · {item.location}
                    </p>
                    <p className="mt-4 text-[#7a6558]">{item.description}</p>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
