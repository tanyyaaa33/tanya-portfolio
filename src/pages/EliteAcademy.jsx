import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Building2,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Globe,
  GraduationCap,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Rocket,
  Stethoscope,
  X,
} from "lucide-react";
import "../styles/elite-academy.css";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDHGKtWGRC-t1kLCWwdOv3y6sZCu8-ANHd_DBcPtpFNxXs9fYiWFA8xNEnhGCiIpmdFbGv8xHHtRvnsZIYE_83q8QIc7XuxAlBDV6Mpr1pLBPFyg2VBtCPfSIQoZqQzS5_s4EHVIuJvEW9tm8tBsKanY8aOns1aDWfBoe9WZ6Yruj08SyJbYyPOlYXgQFRJnYefDw513t05K5b1jYAwsRh9NmAcytutQ-0Sw7B32GnYmUaVVpo3nRT1lNx6q0rSXxkmhyQhOZSeOBg";

const features = [
  {
    icon: Brain,
    title: "Personalized Mentorship",
    text: "Individual growth plans tailored to your learning speed and academic goals.",
  },
  {
    icon: Building2,
    title: "Modern Infrastructure",
    text: "Smart classrooms and state-of-the-art labs for immersive learning.",
  },
  {
    icon: MessageCircle,
    title: "24/7 Doubt Solving",
    text: "Expert support so no question goes unanswered in your journey.",
  },
  {
    icon: BookOpen,
    title: "Premium Study Material",
    text: "Curated high-yield resources by industry-leading subject experts.",
  },
];

const courses = [
  {
    icon: Rocket,
    tag: "Engineering",
    title: "IIT-JEE Prep",
    text: "Comprehensive training for JEE Mains & Advanced with adaptive testing.",
  },
  {
    icon: Stethoscope,
    tag: "Medical",
    title: "NEET Excellence",
    text: "In-depth Biology & Chemistry focus to secure top ranks in NEET.",
  },
  {
    icon: GraduationCap,
    tag: "Core",
    title: "Foundation (8–10)",
    text: "Strengthen fundamentals to build a solid base for competitive exams.",
  },
  {
    icon: Globe,
    tag: "International",
    title: "SAT / ACT",
    text: "Strategic coaching for Ivy League and global university admissions.",
  },
];

const toppers = [
  {
    name: "Rohan Mehta",
    rank: "AIR 10, JEE Advanced 2024",
    quote:
      "The personalized attention and rigorous testing schedule at Elite Academy were instrumental in my rank.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0t06BA5cL7Z5NfCl8A6EVUDOOhyR1BshwJWir5nyPKDq8RLU5SoQkMG7m3MUJfmwFmPr3843ukmdZDVcx-Bauig7Fgi3glHJ8q5FfrR5m5ti4BDbXPOstRg7-YOTeob742LOgxiWBfpTV3IH4oo9d_VGqLyIE-rqvlrjQHSNqcLcKx-uC1xPKwi-1pS8723U2ZMtA22ZZckveT2Ri6_26DInarXVfoB7NHOMLe3jdutmWm37424XbkyQoPT9eQ79cvPtfODKYXcg",
  },
  {
    name: "Priya Sharma",
    rank: "NEET 715/720, 2023",
    quote:
      "The faculty are not just teachers — they are mentors through every mental and academic hurdle.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-5hA6BfR4Af_mhwkWc7NfCQQfxRCDldEyEmPnBLVTI1r66aigLqNprZmHJ-DLqw60rnszruW6owARFnHFiXcrngWzxaTqZz4oPFMlxJ7-ufbjtyg9U9_SDOUeelawqv7DIH2H46wyJIpaGr676r2p-OCS6EzLiq0IHCkkd8MhKIHf_OP4QvG5tVTeZWsm24nPDbk_6l6VOQWpEI2g9fJ1p1ms06Q1X0YUIC-IxKaQs7URLniRrKAJDrPVZ6SR90gdRl-MZL3tU38",
  },
  {
    name: "Aryan Singh",
    rank: "SAT 1600/1600, 2024",
    quote:
      "From profile building to test prep, end-to-end guidance helped me secure a full scholarship at Stanford.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuASD4pwm9woPK0FD6GVP-OycYHTM3SJPEUsllg-ZSBDMT-TAKyQfHwsbYzQYK_TGMQRDEVlTKxXrNp2LYlbq5zBkmuJxNOMkTpMYo17755O96JhSY4y2QDP91_OByvml1iH0asDAN6_w5HbnHDV8ObLVaSf-FqUzkjAPMXPp35g6Ed8q8NqgxNVtS06y2KxiJIUE5l9ZlYzklSw1gJ9YjoqFvAYbWcRXv84xSGH--hgiaGQHFmbYHzUuPuFFqGFFcTi2YzNqdldg4c",
  },
];

const faculty = [
  {
    name: "Dr. Samuel Wright",
    role: "Head of Physics · 25+ Years",
    bio: "IIT Bombay alumnus. Mentored 500+ top-100 JEE rankers. Methodology focuses on conceptual visualization.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkH_nbD3sM-abByz5D4GMxgpa6lxXa5X3Ppnxli_WakT9qSSBBdZViMJ48jn4tZovOQnCbHv46nRuRYqoAm6IuEofPalrm2tZbX4OjtBbdAU3dIiB4YuDyBXQgJ8wy02TJmmkktEoexFxz_GEaMN9NjCpdf2oRjNpum6QW3yTWeaVUK1-fQvJWq6Ui2A3CP7shk9qPlDA5wuD-DmFadDkZp1cDbmT_rKG6X1BjI2TOf2EII4y9G5Iu2bNzBZpV5Gq-wt6ssOwnijY",
  },
  {
    name: "Prof. Elena Gilbert",
    role: "Senior Chemistry Lead · PhD",
    bio: "Harvard-trained educator bringing international pedagogies to NEET. Makes Organic Chemistry a strength for every aspirant.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-7pP_pEyRtbYh_y6bFWWmnDgt0Nvsx0HCFLN5twRsJzOEZ5RNTcp6To6RURq4cV6QBlSlKFH69xdneaIbOSwm9saYYa7Qh9egMpXKy9KDd8x8nWj7iI3jmps7Kc7GunomIIpPgeWC8zG2Vb4FWMLkLtsZlgCpIq-tpO2N0qsmWxUXKjfgKfmd6lzy_MIgS1kYJtZLG3tX1PJsZPl94LJO5DuWNfR_-KbZ4tNNFQ4MO_rBa271q0t7pavoZTRESrBeJp_qruZ8WB0",
  },
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "2,400+", label: "Selections Since 2010" },
  { value: "120+", label: "Expert Faculty" },
  { value: "98%", label: "Parent Satisfaction" },
];

const faqs = [
  {
    q: "What batches are currently open for admission?",
    a: "We run rolling admissions for JEE (11th, 12th, droppers), NEET, Foundation (8–10), and SAT/ACT. New batches start every month — enquire for the latest schedule.",
  },
  {
    q: "Do you offer online and hybrid classes?",
    a: "Yes. Choose full classroom, live online, or hybrid mode. All students get access to recorded lectures, doubt forums, and weekly tests.",
  },
  {
    q: "How is Elite Academy different from other institutes?",
    a: "Smaller batch sizes (max 25), dedicated mentors per student, AI-powered performance tracking, and weekly parent progress reports.",
  },
  {
    q: "Is scholarship or fee concession available?",
    a: "Merit scholarships up to 50% for top performers in our entrance test. Need-based concessions are reviewed case-by-case.",
  },
  {
    q: "Can I book a free counselling session before enrolling?",
    a: "Absolutely. Fill the form below or call us — every family gets a free 30-minute career counselling session with our academic advisors.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function Section({ children, className = "", id }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
    >
      {children}
    </motion.section>
  );
}

export default function EliteAcademy() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    grade: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const navItems = [
    { label: "Courses", id: "courses" },
    { label: "Success Stories", id: "success" },
    { label: "Faculty", id: "faculty" },
    { label: "FAQ", id: "faq" },
  ];

  return (
    <div className="elite-academy scroll-smooth overflow-x-hidden bg-[#f8f9ff] text-[#0b1c30]">
      {/* Demo banner */}
      <div className="bg-[#fd761a] px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        Website concept demo ·{" "}
        <Link to="/" className="underline underline-offset-2 hover:opacity-90">
          View developer portfolio
        </Link>
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-[#c6c6cd] bg-white transition-shadow ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
          <button
            type="button"
            onClick={() => scrollTo("top")}
            className="text-left text-xl font-bold text-black"
          >
            Elite Academy
          </button>

          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-sm font-semibold text-[#45464d] transition-colors hover:text-black"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("enroll")}
              className="rounded-lg bg-[#fd761a] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-transform active:scale-95"
            >
              Enroll Now
            </button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-black md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#c6c6cd] bg-white px-6 py-4 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="block w-full py-2.5 text-left text-sm font-semibold text-[#45464d]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("enroll")}
              className="mt-2 w-full rounded-lg bg-[#fd761a] py-3 text-sm font-semibold text-white"
            >
              Enroll Now
            </button>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="top"
          className="relative flex min-h-[85vh] items-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_IMG}
              alt="Students in a modern coaching classroom"
              className="h-full w-full object-cover"
            />
            <div className="elite-hero-gradient absolute inset-0" />
          </div>

          <motion.div
            className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block bg-[#fd761a] px-3 py-1 text-[11px] font-bold tracking-widest text-white uppercase">
              India&apos;s Premier Learning Hub
            </span>
            <h1 className="max-w-2xl text-4xl leading-tight font-extrabold text-white md:text-6xl">
              Empowering Ambitious Minds for a Brighter Future
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
              Expert-led mentorship for IIT-JEE, NEET, and International Exams.
              We transform potential into performance — with proven results.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollTo("enroll")}
                className="rounded-lg bg-[#fd761a] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform active:scale-95"
              >
                Book Free Counselling
              </button>
              <button
                type="button"
                onClick={() => scrollTo("courses")}
                className="rounded-lg border-2 border-white/80 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                View Programs
              </button>
            </div>
          </motion.div>
        </section>

        {/* Stats bar */}
        <div className="border-b border-[#c6c6cd] bg-white">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold text-[#fd761a] md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-medium text-[#45464d]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why choose us */}
        <Section className="bg-[#eff4ff] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold tracking-widest text-[#9d4300] uppercase">
                Why Elite Academy
              </p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                Built for serious aspirants
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <div key={f.title} className="group text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#131b2e] text-white transition-all group-hover:scale-110 group-hover:bg-[#fd761a]">
                    <f.icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-[#45464d]">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Courses */}
        <Section id="courses" className="py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold tracking-widest text-[#9d4300] uppercase">
                  Expertise Defined
                </p>
                <h2 className="mt-1 text-3xl font-bold md:text-4xl">
                  Curated Academic Programs
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollTo("enroll")}
                className="flex items-center gap-1 self-start border-b-2 border-[#fd761a] pb-1 text-sm font-semibold hover:text-[#9d4300] md:self-auto"
              >
                View All Programs <ArrowRight size={16} />
              </button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {courses.map((c) => (
                <div
                  key={c.title}
                  className="group flex flex-col rounded-xl border border-[#c6c6cd] bg-white p-6 transition-all hover:shadow-xl"
                >
                  <c.icon size={36} className="mb-4 text-[#9d4300]" />
                  <span className="mb-3 self-start rounded bg-[#ffdbca] px-2 py-0.5 text-[10px] font-bold text-[#783200] uppercase">
                    {c.tag}
                  </span>
                  <h4 className="text-lg font-bold">{c.title}</h4>
                  <p className="mt-2 mb-6 flex-grow text-sm text-[#45464d]">
                    {c.text}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo("enroll")}
                    className="flex items-center gap-1 text-sm font-semibold transition-transform group-hover:translate-x-1"
                  >
                    Learn More <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Success stories */}
        <Section
          id="success"
          className="bg-[#131b2e] py-20 text-white"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold md:text-4xl">Hall of Fame</h2>
              <p className="mx-auto mt-3 max-w-xl text-[#7c839b]">
                Celebrating scholars who redefined excellence in India&apos;s
                toughest examinations.
              </p>
            </div>
            <div className="grid gap-10 md:grid-cols-3">
              {toppers.map((t) => (
                <div key={t.name} className="group text-center">
                  <div className="relative mx-auto mb-5 h-44 w-44 overflow-hidden rounded-full border-4 border-[#fd761a] transition-transform group-hover:scale-105">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h4 className="text-xl font-bold">{t.name}</h4>
                  <p className="mb-3 font-bold text-[#ffb690]">{t.rank}</p>
                  <p className="text-sm italic text-[#7c839b]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Faculty */}
        <Section id="faculty" className="py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-12">
              <p className="text-sm font-bold tracking-widest text-[#9d4300] uppercase">
                The Architects of Success
              </p>
              <h2 className="mt-1 text-3xl font-bold md:text-4xl">
                Meet Our Distinguished Faculty
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {faculty.map((f) => (
                <div
                  key={f.name}
                  className="flex flex-col items-center gap-6 rounded-xl bg-[#eff4ff] p-6 transition-shadow hover:shadow-md md:flex-row md:items-start"
                >
                  <img
                    src={f.img}
                    alt={f.name}
                    className="h-72 w-full rounded-lg border border-[#c6c6cd] object-cover shadow-sm md:w-52"
                  />
                  <div>
                    <h4 className="text-xl font-bold">{f.name}</h4>
                    <p className="mt-1 font-bold text-[#9d4300]">{f.role}</p>
                    <p className="mt-3 text-sm text-[#45464d]">{f.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" className="bg-[#eff4ff] py-20">
          <div className="mx-auto max-w-[800px] px-6">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold md:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-[#45464d]">
                Everything parents and students ask before joining.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={faq.q}
                  className={`rounded-xl border border-[#c6c6cd] bg-white transition-all ${
                    openFaq === i ? "elite-faq-open shadow-md" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                  >
                    {faq.q}
                    <ChevronDown
                      size={20}
                      className="elite-faq-icon shrink-0 text-[#9d4300] transition-transform"
                    />
                  </button>
                  {openFaq === i && (
                    <p className="border-t border-[#eff4ff] px-5 pb-5 text-sm leading-relaxed text-[#45464d]">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Lead form */}
        <Section id="enroll" className="bg-[#e5eeff] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col gap-10 rounded-2xl border border-[#c6c6cd] bg-white p-8 shadow-xl md:flex-row md:p-12">
              <div className="flex-1">
                <h2 className="text-3xl font-bold md:text-4xl">
                  Unlock Your True Potential
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[#45464d]">
                  Book a complimentary career counselling session with our
                  expert mentors to map your academic journey.
                </p>
                <ul className="mt-8 space-y-4">
                  {[
                    "Personalized Weakness Analysis",
                    "Customized Exam Strategy",
                    "Study Planner & Resource Guide",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-semibold"
                    >
                      <CheckCircle
                        size={20}
                        className="shrink-0 text-[#fd761a]"
                        fill="#fd761a"
                        stroke="white"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-2 text-sm text-[#45464d]">
                  <p className="flex items-center gap-2">
                    <Phone size={16} className="text-[#fd761a]" />
                    +91 98765 43210 · +91 11 4567 8900
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={16} className="text-[#fd761a]" />
                    admissions@eliteacademy.in
                  </p>
                </div>
              </div>

              <div className="flex-1">
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-xl bg-[#eff4ff] p-10 text-center">
                    <CheckCircle
                      size={48}
                      className="text-[#fd761a]"
                      fill="#fd761a"
                      stroke="white"
                    />
                    <h3 className="mt-4 text-xl font-bold">Thank you!</h3>
                    <p className="mt-2 text-sm text-[#45464d]">
                      Our counsellor will call you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-sm font-semibold">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Rahul Kumar"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-3 py-2.5 outline-none focus:border-[#fd761a] focus:ring-2 focus:ring-[#fd761a]/30"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-semibold">
                          Phone Number
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 99887 76655"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-3 py-2.5 outline-none focus:border-[#fd761a] focus:ring-2 focus:ring-[#fd761a]/30"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">
                        Interested Course
                      </label>
                      <select
                        required
                        value={form.course}
                        onChange={(e) =>
                          setForm({ ...form, course: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-3 py-2.5 outline-none focus:border-[#fd761a] focus:ring-2 focus:ring-[#fd761a]/30"
                      >
                        <option value="">Select a Program</option>
                        <option>IIT-JEE Prep</option>
                        <option>NEET Excellence</option>
                        <option>Foundation Courses</option>
                        <option>SAT/ACT Coaching</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">
                        Current Class / Grade
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Class 11"
                        value={form.grade}
                        onChange={(e) =>
                          setForm({ ...form, grade: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-3 py-2.5 outline-none focus:border-[#fd761a] focus:ring-2 focus:ring-[#fd761a]/30"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-2 w-full rounded-lg bg-[#fd761a] py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110 active:scale-[0.98]"
                    >
                      Get a Free Career Counselling Session
                    </button>
                    <p className="text-center text-xs text-[#45464d]">
                      We respect your privacy. No spam, only academic value.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 bg-[#131b2e] text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <p className="text-xl font-bold">Elite Academy</p>
              <p className="mt-2 max-w-xs text-sm text-[#7c839b]">
                Empowering India&apos;s next generation of engineers, doctors,
                and global leaders.
              </p>
              <p className="mt-4 text-sm text-[#7c839b]">
                Sector 62, Noida · South Extension, New Delhi
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[#7c839b]">
              {["Privacy Policy", "Terms of Service", "Contact", "Careers"].map(
                (l) => (
                  <a key={l} href="#" className="hover:text-[#fd761a]">
                    {l}
                  </a>
                ),
              )}
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
            <p className="text-xs text-[#7c839b]/80">
              © 2025 Elite Academy. All rights reserved.
            </p>
            <p className="text-xs text-[#7c839b]">
              Website concept by{" "}
              <Link
                to="/"
                className="font-semibold text-[#ffb690] hover:underline"
              >
                Tanya Aggarwal
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp CTA — essential for Indian coaching institutes */}
      <a
        href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Elite%20Academy"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
