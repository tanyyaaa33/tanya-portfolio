import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Coffee,
  Leaf,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from "lucide-react";

const menuItems = [
  {
    category: "Coffee",
    items: [
      { name: "Gulmohar Latte", price: "₹180", desc: "House blend with caramel notes" },
      { name: "Cold Brew", price: "₹160", desc: "18-hour steeped, smooth finish" },
      { name: "Masala Chai", price: "₹90", desc: "Slow-brewed with whole spices" },
    ],
  },
  {
    category: "Fresh Bakes",
    items: [
      { name: "Almond Croissant", price: "₹140", desc: "Buttery layers, toasted almonds" },
      { name: "Banana Walnut Cake", price: "₹120", desc: "Moist, homestyle slice" },
      { name: "Sourdough Toast", price: "₹110", desc: "With artisan jam & butter" },
    ],
  },
  {
    category: "Brunch",
    items: [
      { name: "Avocado Toast", price: "₹220", desc: "Sourdough, poached egg, chili oil" },
      { name: "Punjabi Plate", price: "₹250", desc: "Paratha, curd, pickle & chai" },
      { name: "Garden Bowl", price: "₹200", desc: "Seasonal greens, grains & tahini" },
    ],
  },
];

const features = [
  {
    icon: Coffee,
    title: "Single-Origin Beans",
    text: "Ethically sourced, freshly roasted every week",
  },
  {
    icon: Leaf,
    title: "Farm-to-Table",
    text: "Local produce from Noida farmers' markets",
  },
  {
    icon: Star,
    title: "Cozy & Calm",
    text: "A warm corner to work, read, or unwind",
  },
];

const reviews = [
  {
    quote: "Best cold brew in Sector 62. I come here every weekend to work.",
    name: "Priya K.",
  },
  {
    quote: "The Punjabi Plate feels like home. Beautiful space, kind staff.",
    name: "Rahul M.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function GulmoharCafe() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fdf8f3] font-[family-name:var(--font-cafe-body)] text-[#2c1810]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        :root { --font-cafe-display: 'Cormorant Garamond', Georgia, serif; --font-cafe-body: 'DM Sans', system-ui, sans-serif; }
      `}</style>

      <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#c45c3e]/10 bg-[#fdf8f3]/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-[#5c7a6b] transition-colors hover:text-[#2c1810]"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to portfolio</span>
          </Link>

          <a href="#top" className="font-[family-name:var(--font-cafe-display)] text-2xl font-semibold italic text-[#c45c3e]">
            Gulmohar Café
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {["Story", "Menu", "Visit"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-[#5c7a6b] transition-colors hover:text-[#c45c3e]"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#visit"
            className="hidden rounded-full bg-[#c45c3e] px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 md:inline-block"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            className="rounded-lg p-2 text-[#2c1810] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#c45c3e]/10 bg-[#fdf8f3] px-4 py-4 md:hidden">
            {["Story", "Menu", "Visit"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-[#5c7a6b]"
              >
                {item}
              </a>
            ))}
            <a
              href="#visit"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block rounded-full bg-[#c45c3e] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Reserve a Table
            </a>
          </div>
        )}
      </header>

      <section id="top" className="relative overflow-hidden px-4 pt-32 pb-20 md:px-6 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#c45c3e]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-[#5c7a6b]/10 blur-3xl" />

        <motion.div
          className="relative z-10 mx-auto max-w-6xl"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block rounded-full border border-[#5c7a6b]/30 bg-[#5c7a6b]/10 px-4 py-1.5 text-sm font-medium text-[#5c7a6b]"
          >
            Artisan café · Sector 62, Noida
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 max-w-3xl font-[family-name:var(--font-cafe-display)] text-5xl leading-tight font-semibold italic text-[#2c1810] sm:text-6xl md:text-7xl"
          >
            Where every cup tells a story
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-[#5c7a6b] md:text-xl"
          >
            Fresh roasts, warm bakes, and a sunlit space to slow down. Your
            neighbourhood escape for coffee, brunch, and quiet afternoons.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="rounded-full bg-[#c45c3e] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#c45c3e]/25 transition-transform hover:scale-105"
            >
              Explore Menu
            </a>
            <a
              href="#visit"
              className="rounded-full border border-[#c45c3e]/40 px-8 py-3.5 text-sm font-semibold text-[#c45c3e] transition-colors hover:bg-[#c45c3e]/5"
            >
              Find Us
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-16 grid grid-cols-3 gap-6 border-t border-[#c45c3e]/15 pt-10 sm:max-w-lg"
          >
            {[
              { value: "4.9", label: "Google Rating" },
              { value: "50+", label: "Menu Items" },
              { value: "7 AM", label: "Opens Daily" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-cafe-display)] text-2xl font-semibold italic text-[#c45c3e] md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#5c7a6b] sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section id="story" className="bg-[#f3ebe3] px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold tracking-widest text-[#c45c3e] uppercase">
              Our Story
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-cafe-display)] text-4xl font-semibold italic text-[#2c1810] md:text-5xl">
              Rooted in warmth, brewed with care
            </h2>
            <p className="mt-6 text-[#5c7a6b] leading-relaxed">
              Gulmohar Café started as a small dream — a place where students,
              families, and freelancers could gather over honest food and
              thoughtfully crafted coffee. Named after the flame-tree that
              blooms across Indian summers, we bring that same warmth to every
              plate and pour.
            </p>
            <p className="mt-4 text-[#5c7a6b] leading-relaxed">
              From our house-blend espresso to homestyle Punjabi brunch, every
              dish is made fresh daily with ingredients sourced from local
              markets.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {["☕", "🥐", "🌿", "🍳"].map((emoji, i) => (
              <div
                key={emoji}
                className={`flex items-center justify-center rounded-2xl bg-[#fdf8f3] text-5xl shadow-sm ${
                  i === 1 ? "mt-8" : i === 2 ? "-mt-4" : ""
                }`}
                style={{ minHeight: i % 2 === 0 ? "140px" : "120px" }}
              >
                {emoji}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="menu" className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-semibold tracking-widest text-[#c45c3e] uppercase">
            Menu Highlights
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-cafe-display)] text-4xl font-semibold italic text-[#2c1810] md:text-5xl">
            Crafted to delight
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#5c7a6b]">
            Seasonal specials rotate weekly. Ask our baristas for today&apos;s
            fresh bake.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 md:grid-cols-3">
          {menuItems.map((section, si) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: si * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-[#c45c3e]/15 bg-white p-6 shadow-sm"
            >
              <h3 className="font-[family-name:var(--font-cafe-display)] text-2xl font-semibold italic text-[#c45c3e]">
                {section.category}
              </h3>
              <ul className="mt-6 space-y-5">
                {section.items.map((item) => (
                  <li key={item.name} className="border-b border-[#f3ebe3] pb-4 last:border-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-[#2c1810]">{item.name}</p>
                      <p className="shrink-0 font-semibold text-[#c45c3e]">{item.price}</p>
                    </div>
                    <p className="mt-1 text-sm text-[#5c7a6b]">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#5c7a6b] px-4 py-20 text-[#fdf8f3] md:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
                <f.icon size={26} />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-cafe-display)] text-xl font-semibold italic">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-white/80">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-[family-name:var(--font-cafe-display)] text-4xl font-semibold italic text-[#2c1810]">
            Loved by locals
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reviews.map((r, i) => (
              <motion.blockquote
                key={r.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-[#c45c3e]/15 bg-[#f3ebe3] p-8"
              >
                <div className="mb-3 flex gap-1 text-[#c45c3e]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg italic text-[#2c1810]">&ldquo;{r.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-semibold text-[#5c7a6b]">
                  — {r.name}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="bg-[#f3ebe3] px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-widest text-[#c45c3e] uppercase">
                Visit Us
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-cafe-display)] text-4xl font-semibold italic text-[#2c1810]">
                Come say hello
              </h2>
              <ul className="mt-8 space-y-5 text-[#5c7a6b]">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-[#c45c3e]" />
                  <span>
                    Shop 14, Gulmohar Market
                    <br />
                    Sector 62, Noida 201309
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={20} className="shrink-0 text-[#c45c3e]" />
                  <span>Mon – Sun · 7:00 AM – 10:00 PM</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="shrink-0 text-[#c45c3e]" />
                  <span>+91 98765 43210</span>
                </li>
              </ul>
              <a
                href="tel:+919876543210"
                className="mt-8 inline-block rounded-full bg-[#c45c3e] px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Call to Reserve
              </a>
            </div>

            <div className="flex items-center justify-center rounded-2xl border border-[#c45c3e]/20 bg-[#fdf8f3] p-10">
              <div className="text-center">
                <p className="text-6xl">📍</p>
                <p className="mt-4 font-[family-name:var(--font-cafe-display)] text-2xl font-semibold italic text-[#2c1810]">
                  5 min from Noida City Centre
                </p>
                <p className="mt-2 text-sm text-[#5c7a6b]">
                  Free parking available on weekends
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#c45c3e]/10 px-4 py-8 text-center md:px-6">
        <p className="font-[family-name:var(--font-cafe-display)] text-xl font-semibold italic text-[#c45c3e]">
          Gulmohar Café
        </p>
        <p className="mt-2 text-sm text-[#5c7a6b]">
          Website built by{" "}
          <Link to="/" className="font-semibold text-[#c45c3e] hover:underline">
            Tanya Aggarwal
          </Link>{" "}
          © 2025
        </p>
      </footer>
    </div>
  );
}
