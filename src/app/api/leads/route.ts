import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { leadFormSchema, type ValidatedLead } from "@/lib/lead-schema";
import { checkLeadRateLimit } from "@/lib/lead-rate-limit";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

function renderLeadEmail(lead: ValidatedLead, timestamp: string) {
  const fields: Array<[string, string]> = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company || "Not specified"],
    ["Selected interest", lead.interest],
    ["Product or service", lead.product || "Not specified"],
    ["Enquiry message", lead.message],
    ["Submitted at (UTC)", timestamp],
    ["Source", lead.source === "chatbot" ? "RUVEXON sales chatbot" : "RUVEXON contact form"],
  ];

  const html = `<div style="font-family:Arial,sans-serif;color:#17243a;max-width:680px"><h1 style="color:#101b2d">New RUVEXON enquiry</h1><table style="border-collapse:collapse;width:100%">${fields.map(([label, value]) => `<tr><th align="left" style="padding:10px;border-bottom:1px solid #e4eaf2;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px;border-bottom:1px solid #e4eaf2;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}</table></div>`;
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  return { html, text };
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = request.headers.get("x-real-ip") || forwardedFor?.split(",").pop()?.trim() || "unknown";
  return createHash("sha256").update(address).digest("hex");
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    let originUrl: URL;
    try {
      originUrl = new URL(origin);
    } catch {
      return NextResponse.json({ error: "This request could not be accepted." }, { status: 403 });
    }
    if (originUrl.host !== request.headers.get("host")) {
      return NextResponse.json({ error: "This request could not be accepted." }, { status: 403 });
    }
  }

  const rateLimit = checkLeadRateLimit(getClientKey(request));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
    );
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Send the enquiry as JSON." }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 10_000) {
    return NextResponse.json({ error: "The enquiry is too large." }, { status: 413 });
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return NextResponse.json({ error: "The enquiry could not be read." }, { status: 400 });
  }
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > 10_000) {
      await reader.cancel();
      return NextResponse.json({ error: "The enquiry is too large." }, { status: 413 });
    }
    chunks.push(value);
  }
  const body = Buffer.concat(chunks).toString("utf8");

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "The enquiry could not be read." }, { status: 400 });
  }

  const parsed = leadFormSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the enquiry details and consent, then try again." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ error: "This request could not be accepted." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.LEAD_NOTIFICATION_EMAIL;
  const sender = process.env.LEAD_EMAIL_FROM;
  if (!apiKey || !recipient || !sender) {
    return NextResponse.json({ error: "Enquiry delivery is not configured. Please try again later." }, { status: 503 });
  }

  const timestamp = new Date().toISOString();
  const email = renderLeadEmail(parsed.data, timestamp);
  const resend = new Resend(apiKey);
  try {
    const result = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: parsed.data.email,
      subject: `New RUVEXON enquiry: ${parsed.data.interest}`,
      ...email,
    });
    if (result.error || !result.data?.id) {
      return NextResponse.json({ error: "We could not send your enquiry. Please try again later." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "We could not send your enquiry. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
