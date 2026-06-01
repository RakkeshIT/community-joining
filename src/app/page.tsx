"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import VairaaLogo from "./assets/VairaaLogo.png";
import { useRouter } from "next/navigation";

const FEATURES = [
  {
    icon: "🎓",
    tag: "SKILL BUILDING",
    title: "Learn New Skills",
    desc: "Structured learning paths for beginners to advanced. Web dev, DSA, cloud, and more — learn at your own pace with project-based curriculum designed for students.",
    highlights: ["Beginner friendly", "Project based", "Self-paced"],
  },
  {
    icon: "🤖",
    tag: "STAY AHEAD",
    title: "AI Tools 2026",
    desc: "Master the latest AI tools that top companies actually use. ChatGPT, Cursor, Copilot, Midjourney and more — we teach you how to 10x your productivity as a developer.",
    highlights: ["ChatGPT & Copilot", "AI-powered dev", "Prompt engineering"],
  },
  {
    icon: "💼",
    tag: "CAREER GROWTH",
    title: "Placement Support",
    desc: "From resume building to cracking interviews — we guide you through every step. Learn how to find jobs, apply smart, negotiate offers, and land your first tech role.",
    highlights: ["Resume reviews", "Mock interviews", "Job search strategy"],
  },
  {
    icon: "🧑‍🏫",
    tag: "1-ON-1 GUIDANCE",
    title: "Personal Mentorship",
    desc: "Get paired with an experienced mentor from the industry. Ask anything, get real feedback, and have someone in your corner throughout your learning journey.",
    highlights: ["Industry mentors", "Weekly 1-on-1s", "Career roadmaps"],
  },
  {
    icon: "🔥",
    tag: "TRENDING TECH",
    title: "Latest Technologies",
    desc: "We track what is hot in 2026 and build curriculum around it. Next.js, DevOps, LLMs, system design — always learning what the market demands right now.",
    highlights: ["Updated monthly", "Industry-aligned", "Real projects"],
  },
  {
    icon: "🤝",
    tag: "COMMUNITY",
    title: "Peer Network",
    desc: "Learn alongside 500+ students and developers across Tamil Nadu. Collaborate on projects, share resources, crack hackathons, and grow together as a community.",
    highlights: ["Group projects", "Study circles", "Hackathon teams"],
  },
];
 

const TECH_TAGS = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "DSA",
  "System Design", "AWS", "Docker", "PostgreSQL", "MongoDB", "GraphQL",
];

const STATS = [
  { label: "Members", value: "200+" },
  { label: "Projects", value: "10+" },
  { label: "Webinars", value: "20+" },
  { label: "Students Trained", value: "300+" },
];

// Pre-computed outside render to avoid Math.random impurity error
const PARTICLES = Array.from({ length: 30 }).map((_, i) => ({
  width: Math.random() * 3 + 1,
  height: Math.random() * 3 + 1,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  color: i % 3 === 0 ? "#C9922A" : i % 3 === 1 ? "#E8B84B" : "#ffffff22",
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 3,
}));

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ width: p.width, height: p.height, left: p.left, top: p.top, background: p.color }}
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function GoldOrb({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none blur-[40px] ${className}`}
      style={{ background: "radial-gradient(circle, #C9922A33 0%, transparent 70%)" }}
      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function Home() {
  const [joined, setJoined] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
  const router = useRouter();
  return (
    <main className="bg-[#08060A] text-[#F5F0E8] font-mono overflow-x-hidden min-h-screen">

      {/* NAV */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 h-16 bg-[rgba(8,6,10,0.85)] backdrop-blur-xl border-b border-[#C9922A22]"
      >
        <div className="flex items-center gap-3">
          <Image src={VairaaLogo} alt="Vairaa Logo" width={36} height={36} className="object-contain" />
          <span className="text-lg font-bold text-[#E8B84B] tracking-widest">VAIRAA</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#E8B84B", color: "#08060A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/register')}
          className="px-5 py-1.5 bg-transparent border border-[#C9922A] text-[#E8B84B] rounded text-sm tracking-widest cursor-pointer font-mono transition-colors"
        >
          JOIN →
        </motion.button>
      </motion.nav>

      {/* HERO */}
      <div
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center flex-col overflow-hidden pt-16"
      >
        {/* Grid bg */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,146,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,146,42,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <GoldOrb className="-left-[10%] top-[20%] w-[500px] h-[500px]" />
        <GoldOrb className="left-[60%] top-[50%] w-[400px] h-[400px]" />
        <GoldOrb className="left-[30%] top-[70%] w-[300px] h-[300px]" />
        <FloatingParticles />

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 text-center px-4 flex items-center justify-center flex-col"
        >
          {/* Animated Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block mb-8"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-5 rounded-full blur-lg"
                style={{ background: "radial-gradient(circle, #C9922A55 0%, transparent 70%)" }}
              />
              <Image
                src={VairaaLogo}
                alt="Vairaa Coders"
                width={140}
                height={140}
                className="object-contain relative z-[1] "
                priority
              />
            </motion.div>
          </motion.div>

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C9922A44] rounded-sm mb-6 text-xs tracking-[0.2em] text-[#E8B84B] uppercase"
          >
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#E8B84B] inline-block"
            />
            Tamil Nadu&apos;s Elite Dev Community
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] mb-4 tracking-tight"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            <span className="text-[#F5F0E8]">Build.</span>{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9922A 0%, #E8B84B 50%, #F5D37A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Connect.
            </span>{" "}
            <span className="text-[#F5F0E8]">Conquer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-[clamp(1rem,2vw,1.2rem)] text-[#A09880] max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Join Vairaa Coders — where ambitious developers from Tamil Nadu grind, grow, and ship together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px #C9922A55" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => router.push('/register')}
              className="px-10 py-3.5 font-bold text-[#08060A] rounded cursor-pointer tracking-widest text-sm font-mono"
              style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
            >
              JOIN THE SQUAD →
            </motion.button>
            {/* <motion.button
              whileHover={{ scale: 1.05, borderColor: "#E8B84B", color: "#E8B84B" }}
              className="px-10 py-3.5 bg-transparent border border-[#C9922A44] rounded text-[#A09880] text-sm cursor-pointer tracking-widest font-mono transition-all"
            >
              EXPLORE PROJECTS
            </motion.button> */}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[#C9922A44] text-2xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>

      {/* STATS BAR */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="border-t border-b border-[#C9922A22] flex justify-center flex-wrap"
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`px-14 py-8 text-center flex-1 basis-[150px] ${i < STATS.length - 1 ? "border-r border-[#C9922A22]" : ""}`}
          >
            <div
              className="text-[2.2rem] font-black"
              style={{
                background: "linear-gradient(135deg, #C9922A, #E8B84B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}
            >
              {stat.value}
            </div>
            <div className="text-xs text-[#706050] tracking-[0.15em] mt-1">{stat.label.toUpperCase()}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* FEATURES */}
        <section id="community" className="py-24 px-8 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs text-[#E8B84B] tracking-[0.2em] mb-4">WHAT WE DO</div>
          <h2
            className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-[#F5F0E8] m-0 mb-4"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Everything a student needs to win.
          </h2>
          <p className="text-[#706050] text-base max-w-xl mx-auto leading-relaxed">
            From learning your first framework to landing your dream job — Vairaa has you covered at every step.
          </p>
        </motion.div>
 
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group relative p-7 border border-[#C9922A18] rounded-xl bg-[rgba(201,146,42,0.02)] cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                style={{ background: "radial-gradient(ellipse at top left, rgba(201,146,42,0.07) 0%, transparent 70%)" }}
              />
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9922A44] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
 
              <div className="relative z-10">
                {/* Tag + Icon row */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] tracking-[0.2em] text-[#C9922A88] font-bold border border-[#C9922A22] px-2.5 py-1 rounded-sm">
                    {f.tag}
                  </span>
                  <span className="text-3xl">{f.icon}</span>
                </div>
 
                {/* Title */}
                <h3
                  className="text-lg font-bold mb-3 text-[#F5F0E8] tracking-tight"
                  style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                >
                  {f.title}
                </h3>
 
                {/* Desc */}
                <p className="text-sm text-[#706050] leading-relaxed mb-5">{f.desc}</p>
 
                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {f.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] px-3 py-1 rounded-full text-[#C9922A] tracking-wide"
                      style={{ background: "rgba(201,146,42,0.08)", border: "1px solid rgba(201,146,42,0.15)" }}
                    >
                      ✦ {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TECH TAGS MARQUEE */}
      <section className="py-12 px-8 pb-24 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="text-xs text-[#E8B84B] tracking-[0.2em]">TECH STACK WE MASTER</div>
        </motion.div>
        <motion.div
          animate={{ x: [0, -800] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 w-max"
        >
          {[...TECH_TAGS, ...TECH_TAGS].map((tag, i) => (
            <span
              key={i}
              className="px-5 py-1.5 border border-[#C9922A33] rounded-sm text-xs text-[#A09880] tracking-widest whitespace-nowrap bg-[rgba(201,146,42,0.04)]"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-8 text-center relative overflow-hidden border-t border-[#C9922A22]">
        <GoldOrb className="left-1/2 top-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-[1]"
        >
          <Image src={VairaaLogo} alt="Vairaa" width={80} height={80} className="object-contain mb-8 mx-auto" />
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F5F0E8] mb-4"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Enna wait panra?
          </h2>
          <p className="text-[#706050] mb-10 text-base">
            Join 200+ Tamil Nadu developers who are already building the future.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px #C9922A66" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setJoined(true)}
            className="px-12 py-4 font-bold text-[#08060A] rounded cursor-pointer tracking-widest text-base font-mono"
            style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
          >
            JOIN VAIRAA CODERS →
          </motion.button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#C9922A22] p-8 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Image src={VairaaLogo} alt="Vairaa" width={28} height={28} className="object-contain" />
          <span className="text-xs text-[#504030]">© 2025 Vairaa Coders. Built with 🔥 in Tamil Nadu.</span>
        </div>
        <div className="flex gap-6">
          {["Twitter", "GitHub", "Discord"].map((s) => (
            <motion.a
              key={s}
              href="#"
              whileHover={{ color: "#E8B84B" }}
              className="text-xs text-[#504030] no-underline tracking-widest transition-colors"
            >
              {s}
            </motion.a>
          ))}
        </div>
      </footer>

      {/* JOIN MODAL */}
      <AnimatePresence>
        {joined && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setJoined(false)}
            className="fixed inset-0 bg-black/85 z-[999] flex items-center justify-center backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0F0C14] border border-[#C9922A55] rounded-xl p-12 text-center max-w-md w-[90%]"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <Image src={VairaaLogo} alt="Vairaa" width={80} height={80} className="object-contain mx-auto" />
              </motion.div>
              <h3
                className="text-2xl text-[#E8B84B] mb-3"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Welcome to Vairaa! 🔥
              </h3>
              <p className="text-[#706050] text-sm mb-8 leading-relaxed">
                Nee join pannitta! Check your inbox for the invite link to our Discord server.
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push('/register')}
                className="px-8 py-2.5 font-bold text-[#08060A] rounded cursor-pointer tracking-widest text-sm font-mono"
                style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
              >
                LET&apos;S GO →
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}