export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center md:mb-14">
      <h2 className="font-display text-3xl font-semibold italic text-[#3d2b1f] md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl text-lg text-[#7a6558]">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-5 h-px w-20 bg-[#c49a6c]/60" />
    </div>
  );
}
