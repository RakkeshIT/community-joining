import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "../../utils/db";
import Registration from "@/app/models/register";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);


// ─── POST /api/register  ───────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const {
      fullName, email, phone, dob, gender, state, city,
      category,
      collegeName, degree, branch, yearOfStudy, graduationYear,
      passedOutYear, jobSearchStatus,
      companyName, jobRole, experience,
      freelanceSkills, platforms,
      skills, knownTools,
      goal, linkedin, github, portfolio,
      howHeard, whyJoin,
    } = body;

    // ── Basic server-side validation ──
    if (!fullName || !email || !phone || !gender || !state || !city || !category || !goal || !howHeard) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ success: false, message: "Invalid email" }, { status: 400 });
    }

    if (!/^\d{10}$/.test(phone)) {
      return NextResponse.json({ success: false, message: "Invalid phone number" }, { status: 400 });
    }

    if (!skills || skills.length === 0) {
      return NextResponse.json({ success: false, message: "Select at least one skill" }, { status: 400 });
    }

    // ── Check for duplicate email ──
    const existing = await Registration.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json(
        { success: false, message: "This email is already registered with Vairaa Coders" },
        { status: 409 }
      );
    }

    // ── Build category-specific sub-document ──
    const categoryInfo: Record<string, object> = {};

    if (category === "student") {
      categoryInfo.studentInfo = { collegeName, degree, branch, yearOfStudy, graduationYear };
    } else if (category === "fresher") {
      categoryInfo.fresherInfo = { collegeName, degree, passedOutYear, jobSearchStatus };
    } else if (category === "working") {
      categoryInfo.workingInfo = { companyName, jobRole, experience };
    } else if (category === "freelancer") {
      categoryInfo.freelancerInfo = { freelanceSkills, platforms };
    }

    // ── Create document ──
    const registration = await Registration.create({
      fullName: fullName.trim(),
      email:    email.toLowerCase().trim(),
      phone:    phone.trim(),
      dob,
      gender,
      state,
      city,
      category,
      ...categoryInfo,
      skills,
      knownTools: knownTools || [],
      goal,
      linkedin:  linkedin || "",
      github:    github   || "",
      portfolio: portfolio|| "",
      howHeard,
      whyJoin:   whyJoin  || "",
      status: "pending",
    });

    await resend.emails.send({
      from: "vairaacoders@gmail.com",
      to: body.email,
      subject: "Welcome to Vairaa",
      html: `
        <h1>Welcome ${body.fullName}</h1>
        <p>Your registration has been received.</p>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful! We will reach out within 24-48 hours.",
        id: registration._id,
      },
      { status: 201 }
    );

  } catch (error: unknown) {
    console.error("Registration error:", error);

    // Mongoose validation error
    if (error instanceof mongoose.Error.ValidationError) {
      const messages = Object.values(error.errors).map((e) => e.message);
      return NextResponse.json(
        { success: false, message: messages.join(", ") },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

// ─── GET /api/register (admin — fetch all registrations) ─────────────────────

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const status   = searchParams.get("status");
    const page     = parseInt(searchParams.get("page")  || "1");
    const limit    = parseInt(searchParams.get("limit") || "20");
    const skip     = (page - 1) * limit;

    // Build filter
    const filter: Record<string, string> = {};
    if (category) filter.category = category;
    if (status)   filter.status   = status;

    const [registrations, total] = await Promise.all([
      Registration.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("-__v"),
      Registration.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data:    registrations,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });

  } catch (error) {
    console.error("Fetch registrations error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch registrations" },
      { status: 500 }
    );
  }
}