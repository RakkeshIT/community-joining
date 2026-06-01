"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import VairaaLogo from "../assets/VairaaLogo.png";
import axios from 'axios'

// ─── Types ───────────────────────────────────────────────────────────────────
type Category = "student" | "fresher" | "working" | "freelancer" | "";

interface FormData {
  // Personal
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  state: string;
  city: string;

  // Category
  category: Category;

  // Student fields
  collegeName: string;
  degree: string;
  branch: string;
  yearOfStudy: string;
  graduationYear: string;

  // Fresher fields
  passedOutYear: string;
  jobSearchStatus: string;

  // Working fields
  companyName: string;
  jobRole: string;
  experience: string;

  // Freelancer fields
  freelanceSkills: string;
  platforms: string;

  // Common
  skills: string[];
  knownTools: string[];
  goal: string;
  linkedin: string;
  github: string;
  portfolio: string;
  howHeard: string;
  whyJoin: string;
  agreeTerms: boolean;
}

const SKILL_OPTIONS = [
  "HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
  "Python", "Java", "C/C++", "SQL", "MongoDB", "AWS", "Docker", "DSA", "Git",
];

const AI_TOOLS = [
  "ChatGPT", "GitHub Copilot", "Cursor", "Gemini", "Midjourney", "Claude", "Perplexity", "None yet",
];

const GOALS = [
  "Get my first tech job",
  "Switch to a better company",
  "Learn new skills",
  "Build projects & portfolio",
  "Crack product company",
  "Start freelancing",
  "Start my own startup",
];

const HOW_HEARD = ["Instagram", "LinkedIn", "Friend/Referral", "College", "WhatsApp Group", "Google", "Other"];

// ─── Step config ─────────────────────────────────────────────────────────────
const STEPS = ["Personal Info", "Your Category", "Education/Work", "Skills & Tools", "Goals & Social", "Review"];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs tracking-[0.12em] text-[#A09880] mb-1.5 font-medium uppercase">
      {children} {required && <span className="text-[#E8B84B]">*</span>}
    </label>
  );
}

function Input({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full bg-[#0F0C14] border border-[#C9922A22] rounded-lg px-4 py-3 text-sm text-[#F5F0E8] placeholder-[#3A3020] focus:outline-none focus:border-[#C9922A88] transition-colors font-mono ${className}`}
    />
  );
}

function Select({ className = "", children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full bg-[#0F0C14] border border-[#C9922A22] rounded-lg px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9922A88] transition-colors font-mono appearance-none ${className}`}
    >
      {children}
    </select>
  );
}

function Textarea({ className = "", ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full bg-[#0F0C14] border border-[#C9922A22] rounded-lg px-4 py-3 text-sm text-[#F5F0E8] placeholder-[#3A3020] focus:outline-none focus:border-[#C9922A88] transition-colors font-mono resize-none ${className}`}
    />
  );
}

function ToggleChip({
  label, selected, onToggle,
}: { label: string; selected: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`px-3 py-1.5 rounded-full text-xs tracking-wide font-mono border transition-all cursor-pointer ${
        selected
          ? "border-[#E8B84B] text-[#E8B84B] bg-[rgba(201,146,42,0.12)]"
          : "border-[#C9922A22] text-[#706050] bg-transparent hover:border-[#C9922A44]"
      }`}
    >
      {selected ? "✦ " : ""}{label}
    </button>
  );
}

function CategoryCard({
  value, icon, title, subtitle, selected, onSelect,
}: { value: Category; icon: string; title: string; subtitle: string; selected: boolean; onSelect: () => void }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
        selected
          ? "border-[#E8B84B] bg-[rgba(201,146,42,0.08)]"
          : "border-[#C9922A22] bg-[rgba(201,146,42,0.02)] hover:border-[#C9922A44]"
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="text-2xl mt-0.5">{icon}</span>
        <div>
          <div className={`text-sm font-bold tracking-wide mb-1 ${selected ? "text-[#E8B84B]" : "text-[#F5F0E8]"}`}>{title}</div>
          <div className="text-xs text-[#706050] leading-relaxed">{subtitle}</div>
        </div>
        {selected && (
          <div className="ml-auto text-[#E8B84B] text-lg mt-0.5">✦</div>
        )}
      </div>
    </motion.button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const [form, setForm] = useState<FormData>({
    fullName: "", email: "", phone: "", dob: "", gender: "", state: "", city: "",
    category: "",
    collegeName: "", degree: "", branch: "", yearOfStudy: "", graduationYear: "",
    passedOutYear: "", jobSearchStatus: "",
    companyName: "", jobRole: "", experience: "",
    freelanceSkills: "", platforms: "",
    skills: [], knownTools: [],
    goal: "", linkedin: "", github: "", portfolio: "",
    howHeard: "", whyJoin: "", agreeTerms: false,
  });

const set = (field: keyof FormData, value: FormData[keyof FormData]) =>
  setForm((prev) => ({ ...prev, [field]: value }));

  const toggleArr = (field: "skills" | "knownTools", val: string) => {
    setForm((prev) => {
      const arr = prev[field] as string[];
      return { ...prev, [field]: arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val] };
    });
  };

  // Validation per step
  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (step === 0) {
      if (!form.fullName.trim()) e.fullName = "Name is required";
      if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = "Valid email required";
      if (!form.phone.match(/^\d{10}$/)) e.phone = "10-digit phone required";
      if (!form.gender) e.gender = "Select gender";
      if (!form.state.trim()) e.state = "State is required";
      if (!form.city.trim()) e.city = "City is required";
    }
    if (step === 1) {
      if (!form.category) e.category = "Select a category";
    }
    if (step === 2) {
      if (form.category === "student") {
        if (!form.collegeName.trim()) e.collegeName = "College name required";
        if (!form.degree) e.degree = "Select degree";
        if (!form.yearOfStudy) e.yearOfStudy = "Select year";
      }
      if (form.category === "working") {
        if (!form.companyName.trim()) e.companyName = "Company name required";
        if (!form.jobRole.trim()) e.jobRole = "Job role required";
      }
    }
    if (step === 3) {
      if (form.skills.length === 0) e.skills = "Select at least one skill";
    }
    if (step === 4) {
      if (!form.goal) e.goal = "Select your goal";
      if (!form.howHeard) e.howHeard = "Tell us how you heard";
    }
    if (step === 5) {
      if (!form.agreeTerms) e.agreeTerms = "Please agree to continue";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, STEPS.length - 1)); };
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)); };
  const submit = async () => { 
    const res = await axios.post("/api/register", form);
    const data = res.data;
    if (data.success) setSubmitted(true);
    else alert(data.message);
};

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <main className="min-h-screen bg-[#08060A] font-mono text-[#F5F0E8] flex flex-col">

      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#C9922A18]">
        <button onClick={() => router.push("/")} className="flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <Image src={VairaaLogo} alt="Vairaa" width={32} height={32} className="object-contain" />
          <span className="text-[#E8B84B] font-bold tracking-widest text-sm">VAIRAA</span>
        </button>
        <span className="text-xs text-[#504030] tracking-widest">MEMBER REGISTRATION</span>
      </div>

      <div className="flex-1 flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-2xl">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="text-xs text-[#E8B84B] tracking-[0.2em] mb-2">JOIN THE COMMUNITY</div>
            <h1
              className="text-3xl md:text-4xl font-bold text-[#F5F0E8] mb-2"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              Become a Vairaa Coder
            </h1>
            <p className="text-sm text-[#706050]">Fill in your details and we will reach out with your onboarding invite.</p>
          </motion.div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex flex-col items-center gap-1 flex-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                      i < step
                        ? "bg-[#E8B84B] border-[#E8B84B] text-[#08060A]"
                        : i === step
                        ? "border-[#E8B84B] text-[#E8B84B] bg-transparent"
                        : "border-[#C9922A22] text-[#504030] bg-transparent"
                    }`}
                  >
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span className={`text-[10px] tracking-wide hidden md:block ${i === step ? "text-[#E8B84B]" : "text-[#504030]"}`}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-[2px] bg-[#C9922A18] rounded-full mt-1">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #C9922A, #E8B84B)" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          {/* Form Card */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="bg-[#0C0910] border border-[#C9922A18] rounded-2xl p-8"
          >
            <div className="text-[10px] tracking-[0.25em] text-[#C9922A66] mb-1">STEP {step + 1} OF {STEPS.length}</div>
            <h2
              className="text-xl font-bold text-[#F5F0E8] mb-6"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              {STEPS[step]}
            </h2>

            {/* ── STEP 0: Personal Info ── */}
            {step === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <Label required>Full Name</Label>
                  <Input placeholder="Eg: Karthik Murugan" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
                  {errors.fullName && <p className="text-[#E8B84B] text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <Label required>Email Address</Label>
                  <Input type="email" placeholder="you@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                  {errors.email && <p className="text-[#E8B84B] text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <Label required>Phone Number</Label>
                  <Input type="tel" placeholder="10-digit mobile" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                  {errors.phone && <p className="text-[#E8B84B] text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Input type="date" value={form.dob} onChange={(e) => set("dob", e.target.value)} />
                </div>
                <div>
                  <Label required>Gender</Label>
                  <Select value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Prefer not to say</option>
                  </Select>
                  {errors.gender && <p className="text-[#E8B84B] text-xs mt-1">{errors.gender}</p>}
                </div>
                <div>
                  <Label required>State</Label>
                  <Select value={form.state} onChange={(e) => set("state", e.target.value)}>
                    <option value="">Select state</option>
                    {["Tamil Nadu","Andhra Pradesh","Karnataka","Kerala","Telangana","Maharashtra","Delhi","Other"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                  {errors.state && <p className="text-[#E8B84B] text-xs mt-1">{errors.state}</p>}
                </div>
                <div>
                  <Label required>City</Label>
                  <Input placeholder="Your city" value={form.city} onChange={(e) => set("city", e.target.value)} />
                  {errors.city && <p className="text-[#E8B84B] text-xs mt-1">{errors.city}</p>}
                </div>
              </div>
            )}

            {/* ── STEP 1: Category ── */}
            {step === 1 && (
              <div className="grid grid-cols-1 gap-3">
                <p className="text-sm text-[#706050] mb-2 -mt-2">Select the option that best describes you right now.</p>
                {([
                  { value: "student", icon: "🎓", title: "Student", subtitle: "Currently pursuing a degree (UG / PG / Diploma)" },
                  { value: "fresher", icon: "🚀", title: "Fresher / Recent Graduate", subtitle: "Graduated within last 2 years, looking for first job" },
                  { value: "working", icon: "💼", title: "Working Professional", subtitle: "Currently employed, looking to upskill or switch" },
                  { value: "freelancer", icon: "💻", title: "Freelancer / Self-employed", subtitle: "Working independently, building skills & client base" },
                ] as { value: Category; icon: string; title: string; subtitle: string }[]).map((c) => (
                  <CategoryCard
                    key={c.value}
                    {...c}
                    selected={form.category === c.value}
                    onSelect={() => set("category", c.value)}
                  />
                ))}
                {errors.category && <p className="text-[#E8B84B] text-xs mt-1">{errors.category}</p>}
              </div>
            )}

            {/* ── STEP 2: Education / Work ── */}
            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(form.category === "student") && (
                  <>
                    <div className="md:col-span-2">
                      <Label required>College / University Name</Label>
                      <Input placeholder="Eg: Anna University" value={form.collegeName} onChange={(e) => set("collegeName", e.target.value)} />
                      {errors.collegeName && <p className="text-[#E8B84B] text-xs mt-1">{errors.collegeName}</p>}
                    </div>
                    <div>
                      <Label required>Degree</Label>
                      <Select value={form.degree} onChange={(e) => set("degree", e.target.value)}>
                        <option value="">Select degree</option>
                        <option>B.E / B.Tech</option>
                        <option>B.Sc</option>
                        <option>B.C.A</option>
                        <option>M.E / M.Tech</option>
                        <option>M.Sc</option>
                        <option>M.C.A</option>
                        <option>Diploma</option>
                        <option>Other</option>
                      </Select>
                      {errors.degree && <p className="text-[#E8B84B] text-xs mt-1">{errors.degree}</p>}
                    </div>
                    <div>
                      <Label>Branch / Department</Label>
                      <Input placeholder="Eg: CSE, IT, ECE" value={form.branch} onChange={(e) => set("branch", e.target.value)} />
                    </div>
                    <div>
                      <Label required>Current Year of Study</Label>
                      <Select value={form.yearOfStudy} onChange={(e) => set("yearOfStudy", e.target.value)}>
                        <option value="">Select year</option>
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                        <option>4th Year</option>
                        <option>Final Semester</option>
                      </Select>
                      {errors.yearOfStudy && <p className="text-[#E8B84B] text-xs mt-1">{errors.yearOfStudy}</p>}
                    </div>
                    <div>
                      <Label>Expected Graduation Year</Label>
                      <Select value={form.graduationYear} onChange={(e) => set("graduationYear", e.target.value)}>
                        <option value="">Select year</option>
                        {["2025","2026","2027","2028"].map((y) => <option key={y}>{y}</option>)}
                      </Select>
                    </div>
                  </>
                )}
                {(form.category === "fresher") && (
                  <>
                    <div className="md:col-span-2">
                      <Label>College / University Name</Label>
                      <Input placeholder="Eg: Anna University" value={form.collegeName} onChange={(e) => set("collegeName", e.target.value)} />
                    </div>
                    <div>
                      <Label>Degree Completed</Label>
                      <Select value={form.degree} onChange={(e) => set("degree", e.target.value)}>
                        <option value="">Select degree</option>
                        <option>B.E / B.Tech</option><option>B.Sc</option><option>B.C.A</option>
                        <option>M.E / M.Tech</option><option>M.Sc</option><option>M.C.A</option><option>Other</option>
                      </Select>
                    </div>
                    <div>
                      <Label>Year of Passing</Label>
                      <Select value={form.passedOutYear} onChange={(e) => set("passedOutYear", e.target.value)}>
                        <option value="">Select year</option>
                        {["2024","2025","2026"].map((y) => <option key={y}>{y}</option>)}
                      </Select>
                    </div>
                    <div className="md:col-span-2">
                      <Label>Job Search Status</Label>
                      <Select value={form.jobSearchStatus} onChange={(e) => set("jobSearchStatus", e.target.value)}>
                        <option value="">Select status</option>
                        <option>Actively searching</option>
                        <option>Casually exploring</option>
                        <option>Waiting after interviews</option>
                        <option>Not started yet</option>
                      </Select>
                    </div>
                  </>
                )}
                {(form.category === "working") && (
                  <>
                    <div className="md:col-span-2">
                      <Label required>Current Company</Label>
                      <Input placeholder="Company name" value={form.companyName} onChange={(e) => set("companyName", e.target.value)} />
                      {errors.companyName && <p className="text-[#E8B84B] text-xs mt-1">{errors.companyName}</p>}
                    </div>
                    <div>
                      <Label required>Job Role / Designation</Label>
                      <Input placeholder="Eg: Software Engineer" value={form.jobRole} onChange={(e) => set("jobRole", e.target.value)} />
                      {errors.jobRole && <p className="text-[#E8B84B] text-xs mt-1">{errors.jobRole}</p>}
                    </div>
                    <div>
                      <Label>Years of Experience</Label>
                      <Select value={form.experience} onChange={(e) => set("experience", e.target.value)}>
                        <option value="">Select</option>
                        <option>Less than 1 year</option>
                        <option>1–2 years</option>
                        <option>3–5 years</option>
                        <option>5+ years</option>
                      </Select>
                    </div>
                  </>
                )}
                {(form.category === "freelancer") && (
                  <>
                    <div className="md:col-span-2">
                      <Label>What do you freelance in?</Label>
                      <Input placeholder="Eg: Web dev, UI/UX, Content writing" value={form.freelanceSkills} onChange={(e) => set("freelanceSkills", e.target.value)} />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Platforms you work on</Label>
                      <Input placeholder="Eg: Upwork, Fiverr, LinkedIn" value={form.platforms} onChange={(e) => set("platforms", e.target.value)} />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ── STEP 3: Skills & Tools ── */}
            {step === 3 && (
              <div className="space-y-7">
                <div>
                  <Label required>Tech Skills you know (select all that apply)</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {SKILL_OPTIONS.map((s) => (
                      <ToggleChip key={s} label={s} selected={form.skills.includes(s)} onToggle={() => toggleArr("skills", s)} />
                    ))}
                  </div>
                  {errors.skills && <p className="text-[#E8B84B] text-xs mt-2">{errors.skills}</p>}
                </div>
                <div>
                  <Label>AI Tools you currently use</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {AI_TOOLS.map((t) => (
                      <ToggleChip key={t} label={t} selected={form.knownTools.includes(t)} onToggle={() => toggleArr("knownTools", t)} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 4: Goals & Social ── */}
            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <Label required>What is your main goal by joining Vairaa?</Label>
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    {GOALS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => set("goal", g)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm cursor-pointer transition-all font-mono ${
                          form.goal === g
                            ? "border-[#E8B84B] text-[#E8B84B] bg-[rgba(201,146,42,0.08)]"
                            : "border-[#C9922A22] text-[#706050] bg-transparent hover:border-[#C9922A44]"
                        }`}
                      >
                        {form.goal === g ? "✦ " : "○ "}{g}
                      </button>
                    ))}
                  </div>
                  {errors.goal && <p className="text-[#E8B84B] text-xs mt-1">{errors.goal}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>LinkedIn Profile</Label>
                    <Input placeholder="linkedin.com/in/yourname" value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} />
                  </div>
                  <div>
                    <Label>GitHub Profile</Label>
                    <Input placeholder="github.com/yourname" value={form.github} onChange={(e) => set("github", e.target.value)} />
                  </div>
                  <div>
                    <Label>Portfolio / Website</Label>
                    <Input placeholder="yourportfolio.com" value={form.portfolio} onChange={(e) => set("portfolio", e.target.value)} />
                  </div>
                  <div>
                    <Label required>How did you hear about us?</Label>
                    <Select value={form.howHeard} onChange={(e) => set("howHeard", e.target.value)}>
                      <option value="">Select</option>
                      {HOW_HEARD.map((h) => <option key={h}>{h}</option>)}
                    </Select>
                    {errors.howHeard && <p className="text-[#E8B84B] text-xs mt-1">{errors.howHeard}</p>}
                  </div>
                </div>
                <div>
                  <Label>Why do you want to join Vairaa? (optional)</Label>
                  <Textarea
                    rows={3}
                    placeholder="Tell us a bit about yourself and what you're looking for..."
                    value={form.whyJoin}
                    onChange={(e) => set("whyJoin", e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* ── STEP 5: Review ── */}
            {step === 5 && (
              <div className="space-y-6">
                {[
                  { section: "Personal", rows: [
                    ["Name", form.fullName], ["Email", form.email], ["Phone", form.phone],
                    ["Gender", form.gender], ["Location", `${form.city}, ${form.state}`],
                  ]},
                  { section: "Category", rows: [["You are a", form.category]] },
                  { section: "Background", rows: [
                    form.category === "student" ? ["College", form.collegeName || "—"] : null,
                    form.category === "working" ? ["Company", form.companyName || "—"] : null,
                    form.category === "working" ? ["Role", form.jobRole || "—"] : null,
                    form.category === "freelancer" ? ["Freelance in", form.freelanceSkills || "—"] : null,
                  ].filter(Boolean) as [string,string][] },
                  { section: "Skills", rows: [
                    ["Tech skills", form.skills.join(", ") || "None selected"],
                    ["AI Tools", form.knownTools.join(", ") || "None"],
                  ]},
                  { section: "Goal", rows: [
                    ["Main goal", form.goal || "—"],
                    ["How heard", form.howHeard || "—"],
                  ]},
                ].map(({ section, rows }) => (
                  <div key={section}>
                    <div className="text-[10px] tracking-[0.2em] text-[#C9922A66] mb-2 uppercase">{section}</div>
                    <div className="bg-[#0F0C14] rounded-xl border border-[#C9922A18] overflow-hidden">
                      {rows.map(([label, value], i) => (
                        <div key={label} className={`flex gap-4 px-4 py-3 text-sm ${i !== 0 ? "border-t border-[#C9922A12]" : ""}`}>
                          <span className="text-[#504030] w-28 shrink-0">{label}</span>
                          <span className="text-[#A09880] capitalize">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <label className="flex items-start gap-3 cursor-pointer mt-4">
                  <input
                    type="checkbox"
                    checked={form.agreeTerms}
                    onChange={(e) => set("agreeTerms", e.target.checked)}
                    className="mt-1 accent-[#E8B84B] w-4 h-4 cursor-pointer"
                  />
                  <span className="text-xs text-[#706050] leading-relaxed">
                    I confirm that the above details are accurate. I agree to Vairaa&apos;s community guidelines and consent to being contacted via email/WhatsApp for onboarding.
                  </span>
                </label>
                {errors.agreeTerms && <p className="text-[#E8B84B] text-xs">{errors.agreeTerms}</p>}
              </div>
            )}

            {/* Nav Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#C9922A18]">
              <button
                type="button"
                onClick={back}
                className={`px-6 py-2.5 text-sm border border-[#C9922A22] rounded-lg text-[#706050] hover:border-[#C9922A44] hover:text-[#A09880] transition-all font-mono cursor-pointer bg-transparent ${step === 0 ? "invisible" : ""}`}
              >
                ← Back
              </button>
              {step < STEPS.length - 1 ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={next}
                  className="px-8 py-2.5 text-sm font-bold text-[#08060A] rounded-lg cursor-pointer font-mono tracking-widest"
                  style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
                >
                  Continue →
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px #C9922A55" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={submit}
                  className="px-8 py-2.5 text-sm font-bold text-[#08060A] rounded-lg cursor-pointer font-mono tracking-widest"
                  style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
                >
                  Submit Application ✦
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/90 z-[999] flex items-center justify-center backdrop-blur-xl px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", damping: 18 }}
              className="bg-[#0C0910] border border-[#C9922A44] rounded-2xl p-10 text-center max-w-md w-full"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 0.7 }}
                className="mb-6"
              >
                <Image src={VairaaLogo} alt="Vairaa" width={80} height={80} className="object-contain mx-auto" />
              </motion.div>
              <div className="text-4xl mb-4">🎉</div>
              <h2
                className="text-2xl font-bold text-[#E8B84B] mb-3"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                You&apos;re in, {form.fullName.split(" ")[0]}!
              </h2>
              <p className="text-sm text-[#706050] leading-relaxed mb-2">
                Welcome to Vairaa Coders. Your application has been received.
              </p>
              <p className="text-xs text-[#504030] mb-8">
                We will reach out to <span className="text-[#A09880]">{form.email}</span> within 24–48 hours with your community invite.
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push("/")}
                className="px-8 py-3 font-bold text-[#08060A] rounded-lg cursor-pointer font-mono tracking-widest text-sm"
                style={{ background: "linear-gradient(135deg, #C9922A, #E8B84B)" }}
              >
                BACK TO HOME →
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}