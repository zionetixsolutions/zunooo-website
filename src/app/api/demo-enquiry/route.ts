
import { NextResponse } from "next/server";
import { demoEnquirySchema } from "@/lib/validations";
import { sql } from "@/lib/db";
import { sendEnquiryEmail } from "@/lib/mailer";
import { checkSubmissionProtection } from "@/lib/submission-protection";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = demoEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];

      return NextResponse.json(
        {
          error:
            firstIssue?.message ??
            "Please verify all required enquiry fields.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const {
      studentName,
      parentName,
      email,
      countryCode,
      phone,
      country,
      ageGroup,
      program,
      learningLevel,
      preferredTime,
      message,
      consent,
    } = parsed.data;

    // Check rate limits and duplicate submissions.
    const protection = await checkSubmissionProtection(
      request,
      "demo",
      `${email.toLowerCase()}::${program.toLowerCase()}`,
      60
    );

    if (!protection.allowed) {
      if (protection.reason === "rate_limit") {
        return NextResponse.json(
          {
            error: "Too many submissions. Please try again after 15 minutes.",
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          error:
            "A demo enquiry for this email and program was already submitted moments ago.",
        },
        { status: 429 }
      );
    }

    const referenceId = `ZN-DEMO-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    // Save demo enquiry in Neon PostgreSQL.
    await sql`
      INSERT INTO demo_enquiries (
        reference_id,
        student_name,
        parent_name,
        email,
        country_code,
        phone,
        country,
        age_group,
        program,
        learning_level,
        preferred_time,
        message,
        consent
      )
      VALUES (
        ${referenceId},
        ${studentName},
        ${parentName || null},
        ${email},
        ${countryCode},
        ${phone},
        ${country},
        ${ageGroup},
        ${program},
        ${learningLevel},
        ${preferredTime},
        ${message || null},
        ${consent}
      )
    `;

    // Send email notification after successful database insertion.
    try {
      await sendEnquiryEmail({
        subject: `New Free Demo Enquiry: ${program}`,
        text: `
NEW FREE DEMO ENQUIRY - ZUNOOO MUSIC ACADEMY

Reference ID: ${referenceId}

STUDENT DETAILS

Student Name: ${studentName}
Parent Name: ${parentName || "Not provided"}
Age Group: ${ageGroup}

CONTACT DETAILS

Email: ${email}
Phone: ${countryCode} ${phone}
Country: ${country}

PROGRAM DETAILS

Program: ${program}
Learning Level: ${learningLevel}
Preferred Time: ${preferredTime}

ADDITIONAL MESSAGE

${message || "No additional message provided."}

Received At: ${new Date().toISOString()}
        `.trim(),
      });
    } catch (emailError) {
      console.error("Demo enquiry email failed:", emailError);
    }

    return NextResponse.json(
      {
        status: "received",
        referenceId,
        studentName,
        program,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Demo enquiry submission error:", error);

    return NextResponse.json(
      {
        error:
          "Unable to submit your demo enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
