import nodemailer from "nodemailer";
import type { SentMessageInfo } from "nodemailer";

export type EmailAttachment = {
  filename: string;
  content: Buffer;
  contentType?: string;
};

export type SendEmailOptions = {
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
};

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass || !Number.isInteger(port) || port <= 0 || port > 65535) {
    return null;
  }
  return { host, port, user, pass };
}

export function isEmailConfigured() {
  return getSmtpConfig() !== null;
}

function getTransporter() {
  const config = getSmtpConfig();
  if (!config) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      // 465 = implicit TLS; 587 = STARTTLS (enforced via requireTLS).
      secure: config.port === 465,
      requireTLS: config.port === 587,
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
      auth: { user: config.user, pass: config.pass },
    });
  }
  return transporter;
}

// Log enough to distinguish auth / connection / delivery failures
// without exposing credentials or applicant PII.
function logSmtpFailure(stage: "send" | "rejected", error: unknown) {
  const config = getSmtpConfig();
  const err = error as { code?: string; command?: string; responseCode?: number; message?: string };
  console.error("[email] SMTP failure", {
    stage,
    host: config?.host,
    port: config?.port,
    code: err?.code,
    command: err?.command,
    responseCode: err?.responseCode,
    message: typeof err?.message === "string" ? err.message.slice(0, 200) : undefined,
  });
}

export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const transport = getTransporter();
  const user = process.env.SMTP_USER?.trim();
  if (!transport || !user) {
    throw new Error("SMTP email is not configured.");
  }

  let info: SentMessageInfo;
  try {
    info = await transport.sendMail({
      from: `"RUVEXON" <${user}>`,
      to: options.to,
      replyTo: options.replyTo,
      subject: options.subject,
      html: options.html,
      text: options.text,
      attachments: options.attachments?.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content,
        contentType: attachment.contentType,
      })),
    });
  } catch (error) {
    logSmtpFailure("send", error);
    throw error;
  }

  const accepted = info.accepted?.length ?? 0;
  const rejected = info.rejected?.length ?? 0;
  if (accepted === 0 || rejected > 0) {
    logSmtpFailure("rejected", new Error(`accepted=${accepted} rejected=${rejected}`));
    throw new Error("SMTP server did not accept the message.");
  }
}
