import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <AnimatedSection id="about" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="About Me" />

        <p className="mx-auto mb-8 max-w-3xl text-center text-lg text-[#7a6558] md:text-xl">
          {about.bio}
        </p>

        <ul className="mx-auto mb-12 flex max-w-2xl flex-col gap-2 text-center sm:text-left">
          {about.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start justify-center gap-2 text-[#3d2b1f] sm:justify-start"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c49a6c]" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="grid gap-6 sm:grid-cols-3">
          {about.stats.map((stat, index) => (
            <AnimatedItem key={stat.label} delay={index * 0.1}>
              <div className="warm-card p-6 text-center">
                <p className="font-display text-3xl font-semibold italic text-[#c49a6c] md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[#7a6558]">{stat.label}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
