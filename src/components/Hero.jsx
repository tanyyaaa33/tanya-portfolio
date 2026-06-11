import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { site } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-4 pt-24 pb-16 md:px-6"
    >
      <div className="pointer-events-none absolute top-32 right-0 h-48 w-48 rounded-full bg-[#c49a6c]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-0 h-40 w-40 rounded-full bg-[#f0e9df] blur-2xl" />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1100px]"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          variants={item}
          className="font-body inline-block text-lg italic text-[#c49a6c]"
        >
          {site.badge}
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display mt-4 text-5xl font-semibold italic text-[#3d2b1f] sm:text-6xl md:text-7xl"
        >
          {site.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="font-display mt-6 max-w-2xl text-2xl font-medium italic text-[#3d2b1f] md:text-3xl"
        >
          {site.title}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-4 max-w-xl text-lg text-[#7a6558] md:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-6 h-px w-24 bg-[#c49a6c]/50"
        />

        <motion.div
          variants={item}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Download size={16} />
            Download Resume
          </a>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center gap-4"
        >
          <a
            href={site.links.github}
            aria-label="GitHub"
            className="rounded-full p-2.5 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
          >
            <GitHubIcon size={22} />
          </a>
          <a
            href={site.links.linkedin}
            aria-label="LinkedIn"
            className="rounded-full p-2.5 text-[#7a6558] transition-colors hover:bg-[#c49a6c]/15 hover:text-[#3d2b1f]"
          >
            <LinkedInIcon size={22} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
