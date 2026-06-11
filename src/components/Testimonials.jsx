import SectionHeading from "./SectionHeading";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import { testimonials } from "../data/portfolio";

export default function Testimonials() {
  return (
    <AnimatedSection id="testimonials" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading title="What People Say" />

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <AnimatedItem key={testimonial.name} delay={index * 0.1}>
              <blockquote className="warm-card h-full p-6 md:p-8">
                <p className="text-lg italic text-[#3d2b1f] md:text-xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#c49a6c]/20 pt-4">
                  <cite className="font-display not-italic font-semibold text-[#3d2b1f]">
                    {testimonial.name}
                  </cite>
                  <p className="text-sm text-[#7a6558]">{testimonial.role}</p>
                </footer>
              </blockquote>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
