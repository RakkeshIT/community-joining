import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Sub-schemas ──────────────────────────────────────────────────────────────

const StudentInfoSchema = new Schema(
  {
    collegeName:     { type: String, trim: true },
    degree:          { type: String, trim: true },
    branch:          { type: String, trim: true },
    yearOfStudy:     { type: String, enum: ["1st Year", "2nd Year", "3rd Year", "4th Year", "Final Semester"] },
    graduationYear:  { type: String },
  },
  { _id: false }
);

const FresherInfoSchema = new Schema(
  {
    collegeName:      { type: String, trim: true },
    degree:           { type: String, trim: true },
    passedOutYear:    { type: String },
    jobSearchStatus:  {
      type: String,
      enum: ["Actively searching", "Casually exploring", "Waiting after interviews", "Not started yet"],
    },
  },
  { _id: false }
);

const WorkingInfoSchema = new Schema(
  {
    companyName:  { type: String, trim: true },
    jobRole:      { type: String, trim: true },
    experience:   {
      type: String,
      enum: ["Less than 1 year", "1–2 years", "3–5 years", "5+ years"],
    },
  },
  { _id: false }
);

const FreelancerInfoSchema = new Schema(
  {
    freelanceSkills: { type: String, trim: true },
    platforms:       { type: String, trim: true },
  },
  { _id: false }
);

// ─── Main Interface ───────────────────────────────────────────────────────────

export interface IRegistration extends Document {
  // Personal
  fullName:   string;
  email:      string;
  phone:      string;
  dob?:       string;
  gender:     "Male" | "Female" | "Prefer not to say";
  state:      string;
  city:       string;

  // Category
  category: "student" | "fresher" | "working" | "freelancer";

  // Category-specific info (only one will be populated)
  studentInfo?:    typeof StudentInfoSchema;
  fresherInfo?:    typeof FresherInfoSchema;
  workingInfo?:    typeof WorkingInfoSchema;
  freelancerInfo?: typeof FreelancerInfoSchema;

  // Skills
  skills:     string[];
  knownTools: string[];

  // Goals & Social
  goal:       string;
  linkedin?:  string;
  github?:    string;
  portfolio?: string;
  howHeard:   string;
  whyJoin?:   string;

  // Meta
  status:     "pending" | "approved" | "rejected";
  createdAt:  Date;
  updatedAt:  Date;
}

// ─── Main Schema ──────────────────────────────────────────────────────────────

const RegistrationSchema = new Schema<IRegistration>(
  {
    // ── Personal ──
    fullName: {
      type:     String,
      required: [true, "Full name is required"],
      trim:     true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name too long"],
    },
    email: {
      type:     String,
      required: [true, "Email is required"],
      unique:   true,
      lowercase: true,
      trim:     true,
      match:    [/^\S+@\S+\.\S+$/, "Enter a valid email address"],
    },
    phone: {
      type:     String,
      required: [true, "Phone number is required"],
      trim:     true,
      match:    [/^\d{10}$/, "Enter a valid 10-digit phone number"],
    },
    dob: {
      type: String,
    },
    gender: {
      type:     String,
      required: [true, "Gender is required"],
      enum:     ["Male", "Female", "Prefer not to say"],
    },
    state: {
      type:     String,
      required: [true, "State is required"],
      trim:     true,
    },
    city: {
      type:     String,
      required: [true, "City is required"],
      trim:     true,
    },

    // ── Category ──
    category: {
      type:     String,
      required: [true, "Category is required"],
      enum:     ["student", "fresher", "working", "freelancer"],
    },

    // ── Category-specific info ──
    studentInfo:    { type: StudentInfoSchema,    default: undefined },
    fresherInfo:    { type: FresherInfoSchema,    default: undefined },
    workingInfo:    { type: WorkingInfoSchema,    default: undefined },
    freelancerInfo: { type: FreelancerInfoSchema, default: undefined },

    // ── Skills ──
    skills: {
      type:     [String],
      required: [true, "At least one skill is required"],
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message:   "Select at least one skill",
      },
    },
    knownTools: {
      type:    [String],
      default: [],
    },

    // ── Goals & Social ──
    goal: {
      type:     String,
      required: [true, "Goal is required"],
      trim:     true,
    },
    linkedin:  { type: String, trim: true, default: "" },
    github:    { type: String, trim: true, default: "" },
    portfolio: { type: String, trim: true, default: "" },
    howHeard: {
      type:     String,
      required: [true, "Please tell us how you heard about us"],
      enum:     ["Instagram", "LinkedIn", "Friend/Referral", "College", "WhatsApp Group", "Google", "Other"],
    },
    whyJoin: { type: String, trim: true, default: "" },

    // ── Admin status ──
    status: {
      type:    String,
      enum:    ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true, // adds createdAt + updatedAt automatically
    versionKey: false,
  }
);

// ─── Indexes ──────────────────────────────────────────────────────────────────

RegistrationSchema.index({ email: 1 });          // fast lookup by email
RegistrationSchema.index({ category: 1 });        // filter by category
RegistrationSchema.index({ status: 1 });          // admin dashboard filter
RegistrationSchema.index({ createdAt: -1 });      // latest registrations first
RegistrationSchema.index({ state: 1, city: 1 });  // location-based queries

// ─── Model (singleton pattern — safe for Next.js hot reload) ─────────────────

const Registration: Model<IRegistration> =
  mongoose.models.Registration ||
  mongoose.model<IRegistration>("Registration", RegistrationSchema);

export default Registration;