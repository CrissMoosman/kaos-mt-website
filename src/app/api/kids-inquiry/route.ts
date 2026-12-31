import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const interestLabels: Record<string, string> = {
  "program-updates": "Program updates",
  "open-house": "Open house",
  "trial-class": "A trial class (when available)",
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { parentName, email, phone, childFirstName, childAge, interests, questions, parentConfirmed } = body;

  if (
    !parentName ||
    !email ||
    !childFirstName ||
    !childAge ||
    !Array.isArray(interests) ||
    interests.length === 0 ||
    parentConfirmed !== true
  ) {
    return NextResponse.json({ error: "All required fields must be filled" }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const interestLabelList = (interests as string[])
    .map((value) => interestLabels[value] ?? value)
    .join(", ");

  const { error } = await resend.emails.send({
    from: "Kaos Muay Thai <onboarding@resend.dev>",
    to: "crissmoosman1@gmail.com",
    subject: "New Kids & Teens Muay Thai Inquiry",
    html: `
      <h2>New Teen Muay Thai Inquiry</h2>
      <p><strong>Parent/Guardian:</strong> ${parentName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
      <p><strong>Child's First Name:</strong> ${childFirstName}</p>
      <p><strong>Child's Age:</strong> ${childAge}</p>
      <p><strong>Program:</strong> Teen Muay Thai</p>
      <p><strong>Interested In:</strong> ${interestLabelList}</p>
      <p><strong>Questions / Experience:</strong></p>
      <blockquote style="border-left:3px solid #dc2626;padding-left:12px;color:#555">${questions || "Not provided"}</blockquote>
      <p><strong>Submitted:</strong> ${new Date().toLocaleString("en-US", { timeZone: "America/Denver" })}</p>
    `,
  });

  if (error) {
    console.error("Resend error:", JSON.stringify(error));
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
