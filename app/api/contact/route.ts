import { NextRequest, NextResponse } from "next/server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message, phone, destination, service } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail) {
      return NextResponse.json(
        { error: "Admin email not configured" },
        { status: 500 },
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Resend API key not configured. Set RESEND_API_KEY in your environment variables.",
        },
        { status: 500 },
      );
    }

    const fromEmail =
      process.env.FROM_EMAIL?.trim() || "Contact Form <onboarding@resend.dev>";

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [adminEmail],
      subject: subject?.trim() || `Contact Form Submission from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
          <div style="background-color: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h2 style="color: #1f2937; margin-top: 0; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            <div style="margin-top: 20px;">
              <p style="color: #4b5563; margin: 10px 0;">
                <strong style="color: #1f2937;">Name:</strong> ${name}
              </p>
              <p style="color: #4b5563; margin: 10px 0;">
                <strong style="color: #1f2937;">Email:</strong>
                <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a>
              </p>
              ${
                phone
                  ? `<p style="color: #4b5563; margin: 10px 0;"><strong style="color: #1f2937;">Phone:</strong> ${phone}</p>`
                  : ""
              }
              ${
                destination
                  ? `<p style="color: #4b5563; margin: 10px 0;"><strong style="color: #1f2937;">Preferred Destination:</strong> ${destination}</p>`
                  : ""
              }
              ${
                service
                  ? `<p style="color: #4b5563; margin: 10px 0;"><strong style="color: #1f2937;">Service Interest:</strong> ${service}</p>`
                  : ""
              }
              ${
                subject
                  ? `<p style="color: #4b5563; margin: 10px 0;"><strong style="color: #1f2937;">Subject:</strong> ${subject}</p>`
                  : ""
              }
              <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p style="color: #1f2937; font-weight: 600; margin-bottom: 10px;">Message:</p>
                <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
          </div>
          <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 20px;">
            This email was sent from your contact form.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      const errorMessage =
        typeof error === "object" && error && "message" in error
          ? String(error.message)
          : String(error);

      if (errorMessage.includes("domain is not verified")) {
        return NextResponse.json(
          {
            error:
              "Email domain not verified. For development, remove FROM_EMAIL from .env.local to use the default test email (onboarding@resend.dev). For production, verify your domain at https://resend.com/domains",
          },
          { status: 403 },
        );
      }

      return NextResponse.json(
        { error: errorMessage || "Failed to send email" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "Email sent successfully", id: data?.id },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
