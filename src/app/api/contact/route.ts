
import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sql } from "@/lib/db";
import { sendEnquiryEmail } from "@/lib/mailer";
import { checkSubmissionProtection } from "@/lib/submission-protection";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];

      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Please complete all required fields.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const {
      fullName,
      email,
      phone,
      subject,
      message,
      consent,
    } = parsed.data;

    // Check rate limits and duplicate submissions.
    const protection = await checkSubmissionProtection(
      request,
      "contact",
      `${email.toLowerCase()}::${subject.toLowerCase()}`,
      45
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
            "This enquiry was just submitted. Please wait a moment before resending.",
        },
        { status: 429 }
      );
    }

    const referenceId = `ZN-MSG-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    // Save enquiry permanently in Neon PostgreSQL.
    await sql`
      INSERT INTO contact_messages (
        reference_id,
        full_name,
        email,
        phone,
        subject,
        message,
        consent
      )
      VALUES (
        ${referenceId},
        ${fullName},
        ${email},
        ${phone || null},
        ${subject},
        ${message},
        ${consent}
      )
    `;

    // Send notification after successful database insertion.
    try {
      await sendEnquiryEmail({
        subject: `New Contact Enquiry: ${subject}`,
        text: `
NEW CONTACT ENQUIRY - ZUNOOO WEBSITE

Reference ID: ${referenceId}

Name: ${fullName}
Email: ${email}
Phone: ${phone || "Not provided"}

Subject: ${subject}

Message:
${message}

Received At: ${new Date().toISOString()}
        `.trim(),
      });
    } catch (emailError) {
      console.error("Contact enquiry email failed:", emailError);
    }

    return NextResponse.json(
      {
        status: "received",
        referenceId,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form submission error:", error);

    return NextResponse.json(
      {
        error: "Unable to submit your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
