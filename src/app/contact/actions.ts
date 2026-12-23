"use server";

import nodemailer from "nodemailer";
import { inquiryEmail } from "@/lib/content";

export type ContactState = {
  ok: boolean;
  message: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  note?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export async function sendInquiry(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (field(formData, "company")) {
    return { ok: true, message: "" };
  }

  const firstName = field(formData, "firstName");
  const lastName = field(formData, "lastName");
  const email = field(formData, "email");
  const message = field(formData, "message");
  const studioRental = field(formData, "topic") === "studio";
  const name = `${firstName} ${lastName}`.trim();

  const draft = { firstName, lastName, email, note: message };

  if (!firstName || !lastName || !email || !message) {
    return { ok: false, message: "Please fill in every field.", ...draft };
  }
  if (!emailPattern.test(email) || email.length > 200) {
    return { ok: false, message: "Please enter a valid email address.", ...draft };
  }
  if (message.length > 5000 || name.length > 200) {
    return { ok: false, message: "That note is too long to send.", ...draft };
  }

  const user = process.env.GMAIL_USER?.trim() || inquiryEmail;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") ?? "";
  if (!pass) {
    return {
      ok: false,
      message: `Please email me directly at ${inquiryEmail}.`,
      ...draft,
    };
  }

  const subject = studioRental
    ? `Studio rental inquiry from ${name}`
    : `Session inquiry from ${name}`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `Paige Rebbecca Photography <${user}>`,
      to: inquiryEmail,
      replyTo: email,
      subject,
      text: `${message}\n\n${name}\n${email}`,
    });
  } catch {
    return {
      ok: false,
      message: "The note could not be sent. Please try again, or email me directly.",
      ...draft,
    };
  }

  return { ok: true, message: "" };
}
