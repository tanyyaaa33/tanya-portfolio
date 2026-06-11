import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { services } from "../data/portfolio";

export default function Services() {
  return (
    <AnimatedSection id="services" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="What I Can Do For You" />

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, index) => (
            <AnimatedItem key={service.title} delay={index * 0.1}>
              <div className="warm-card h-full p-6 md:p-8">
                <span className="text-3xl" role="img" aria-hidden="true">
                  {service.icon}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold italic text-[#3d2b1f]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[#7a6558]">{service.description}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
