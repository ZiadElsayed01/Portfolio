import nodemailer, { type Transporter } from "nodemailer";
import {
  DASHBOARD_URL,
  NOTIFY_EMAIL,
  SMTP_HOST,
  SMTP_PASS,
  SMTP_PORT,
  SMTP_USER,
} from "../config/env.js";

type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (!SMTP_USER || !SMTP_PASS) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
  }
  return cachedTransporter;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const TOPIC_PREFIX_RE = /^\[([^\]]+)\]\r?\n([\s\S]*)$/;
const ARABIC_CHAR_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;
const LATIN_CHAR_RE = /[A-Za-z]/g;

function detectTextDir(text: string): "rtl" | "ltr" {
  const arabicCount = (text.match(ARABIC_CHAR_RE) ?? []).length;
  const latinCount = (text.match(LATIN_CHAR_RE) ?? []).length;
  return arabicCount > latinCount ? "rtl" : "ltr";
}

/**
 * Sends a notification email to the portfolio owner whenever a visitor submits
 * the contact form. Failures are logged and never block saving to MongoDB.
 */
export async function sendContactNotification(payload: ContactMessage): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("[mailer] SMTP_USER or SMTP_PASS is not set — skipping email notification.");
    return;
  }

  const topicMatch = payload.message.match(TOPIC_PREFIX_RE);
  const topic = topicMatch?.[1]?.trim() || null;
  const body = topicMatch ? (topicMatch[2] ?? "").trimStart() : payload.message;
  const bodyDir = detectTextDir(body);
  const bodyAlign = bodyDir === "rtl" ? "right" : "left";

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeTopic = topic ? escapeHtml(topic) : null;
  const safeMessageHtml = body
    .split(/\r?\n/)
    .map((line) => {
      if (line.trim() === "") return '<div style="height: 8px;"></div>';
      const lineDir = detectTextDir(line);
      return `<p dir="${lineDir}" style="margin: 0 0 6px; text-align: ${lineDir === "rtl" ? "right" : "left"};">${escapeHtml(line)}</p>`;
    })
    .join("");
  const safeDashboardUrl = escapeHtml(DASHBOARD_URL);

  const text = [
    "New message from your Portfolio contact form:",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    ...(topic ? [`Topic: ${topic}`] : []),
    "",
    "Message:",
    body,
    "",
    `Open Dashboard: ${DASHBOARD_URL}`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b; background: #fafafa;">
      <div style="background: #ffffff; border: 1px solid #e4e4e7; border-radius: 14px; overflow: hidden;">
        <div style="background: #ea580c; color: #ffffff; padding: 18px 24px;">
          <h1 style="margin: 0; font-size: 18px; font-weight: 700;">New Portfolio Message</h1>
        </div>
        <div style="padding: 24px;">
          <p style="margin: 0 0 12px; font-size: 14px; color: #52525b;">
            <strong style="color: #18181b;">From:</strong> <bdi>${safeName}</bdi>
          </p>
          <p style="margin: 0 0 ${safeTopic ? "12px" : "20px"}; font-size: 14px; color: #52525b;">
            <strong style="color: #18181b;">Email:</strong>
            <a href="mailto:${safeEmail}" style="color: #ea580c; text-decoration: none;">${safeEmail}</a>
          </p>
          ${
            safeTopic
              ? `<p style="margin: 0 0 20px; font-size: 13px;"><span style="display: inline-block; padding: 4px 12px; border-radius: 999px; background: #f4f4f5; color: #3f3f46; font-weight: 600;" dir="${detectTextDir(topic!)}">${safeTopic}</span></p>`
              : ""
          }
          <div dir="${bodyDir}" style="padding: 16px; border-radius: 10px; background: #f4f4f5; font-size: 14px; line-height: 1.65; color: #18181b; text-align: ${bodyAlign};">
            ${safeMessageHtml}
          </div>
          <div style="margin-top: 24px;">
            <a href="${safeDashboardUrl}" style="display: inline-block; padding: 10px 18px; border-radius: 999px; background: #18181b; color: #ffffff; font-size: 13px; font-weight: 600; text-decoration: none;">
              View in Dashboard
            </a>
          </div>
        </div>
      </div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #71717a; text-align: center;">
        You can reply directly to this email to respond to <bdi>${safeName}</bdi>.
      </p>
    </div>
  `;

  const cleanName = payload.name.replace(/["\r\n<>]/g, "").trim() || "Portfolio Visitor";

  try {
    await transporter.sendMail({
      from: {
        name: `${cleanName} (${payload.email})`,
        address: SMTP_USER,
      },
      to: NOTIFY_EMAIL,
      replyTo: {
        name: cleanName,
        address: payload.email,
      },
      subject: `New Portfolio Message from ${cleanName}`,
      text,
      html,
    });
  } catch (error) {
    console.error("[mailer] Failed to send contact notification email:", error);
  }
}
