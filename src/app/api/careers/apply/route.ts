import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { leadIdentitySchema } from "@/lib/lead-schema";
import { checkLeadRateLimit } from "@/lib/lead-rate-limit";
import { getCareerProgram } from "@/data/careers";

export const runtime = "nodejs";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const MAX_REQUEST_BYTES = MAX_RESUME_BYTES + 64 * 1024;
const MAX_DOCX_UNCOMPRESSED_BYTES = 20 * 1024 * 1024;
const RESUME_TYPES: Record<string, string[]> = {
  pdf: ["application/pdf", "application/octet-stream"],
  doc: ["application/msword", "application/x-ole-storage", "application/octet-stream"],
  docx: [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/zip",
    "application/octet-stream",
  ],
};

const instituteSchema = z.string()
  .trim()
  .min(2)
  .max(160)
  .transform((value) => value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim())
  .pipe(z.string().min(2).max(160));

function getSingleText(formData: FormData, key: string) {
  const entries = formData.getAll(key);
  return entries.length === 1 && typeof entries[0] === "string" ? entries[0] : null;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = request.headers.get("x-real-ip") || forwardedFor?.split(",").pop()?.trim() || "unknown";
  return `careers:${createHash("sha256").update(address).digest("hex")}`;
}

function validateResumeContent(extension: string, content: Buffer) {
  if (extension === "pdf") return content.subarray(0, 5).toString("ascii") === "%PDF-";
  if (extension === "doc") {
    return content.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
  }
  if (extension === "docx") {
    if (content.length < 22 || content.readUInt32LE(0) !== 0x04034b50) return false;

    const minimumEocdOffset = Math.max(0, content.length - 65_557);
    let eocdOffset = -1;
    for (let offset = content.length - 22; offset >= minimumEocdOffset; offset -= 1) {
      if (content.readUInt32LE(offset) === 0x06054b50
        && offset + 22 + content.readUInt16LE(offset + 20) === content.length) {
        eocdOffset = offset;
        break;
      }
    }
    if (eocdOffset < 0
      || content.readUInt16LE(eocdOffset + 4) !== 0
      || content.readUInt16LE(eocdOffset + 6) !== 0) return false;

    const entryCount = content.readUInt16LE(eocdOffset + 10);
    const centralDirectorySize = content.readUInt32LE(eocdOffset + 12);
    const centralDirectoryOffset = content.readUInt32LE(eocdOffset + 16);
    const centralDirectoryEnd = centralDirectoryOffset + centralDirectorySize;
    if (entryCount === 0
      || entryCount > 1_000
      || content.readUInt16LE(eocdOffset + 8) !== entryCount
      || centralDirectoryEnd > eocdOffset) return false;

    let offset = centralDirectoryOffset;
    let totalUncompressedBytes = 0;
    let hasContentTypes = false;
    let hasWordDocument = false;
    for (let index = 0; index < entryCount; index += 1) {
      if (offset + 46 > centralDirectoryEnd || content.readUInt32LE(offset) !== 0x02014b50) return false;
      const flags = content.readUInt16LE(offset + 8);
      const compressionMethod = content.readUInt16LE(offset + 10);
      const compressedSize = content.readUInt32LE(offset + 20);
      const uncompressedSize = content.readUInt32LE(offset + 24);
      const filenameLength = content.readUInt16LE(offset + 28);
      const extraLength = content.readUInt16LE(offset + 30);
      const commentLength = content.readUInt16LE(offset + 32);
      const localHeaderOffset = content.readUInt32LE(offset + 42);
      const entryEnd = offset + 46 + filenameLength + extraLength + commentLength;
      if (entryEnd > centralDirectoryEnd
        || (flags & 0x0001) !== 0
        || (compressionMethod !== 0 && compressionMethod !== 8)
        || compressedSize === 0xffffffff
        || uncompressedSize === 0xffffffff
        || localHeaderOffset + 30 > centralDirectoryOffset
        || content.readUInt32LE(localHeaderOffset) !== 0x04034b50) return false;

      const filename = content.subarray(offset + 46, offset + 46 + filenameLength).toString("utf8");
      if (!filename
        || filename.startsWith("/")
        || filename.includes("\\")
        || filename.split("/").includes("..")
        || /vbaProject\.bin/i.test(filename)) return false;

      totalUncompressedBytes += uncompressedSize;
      if (totalUncompressedBytes > MAX_DOCX_UNCOMPRESSED_BYTES) return false;
      if (uncompressedSize > 0 && compressedSize === 0) return false;
      hasContentTypes ||= filename === "[Content_Types].xml";
      hasWordDocument ||= filename === "word/document.xml";
      offset = entryEnd;
    }

    return offset === centralDirectoryEnd && hasContentTypes && hasWordDocument;
  }
  return false;
}

function getSafeFilename(originalName: string, extension: string) {
  const basename = originalName.split(/[\\/]/).pop() ?? "";
  const sanitized = basename
    .normalize("NFKC")
    .replace(/[^A-Za-z0-9._-]/g, "_")
    .replace(/^\.+/, "")
    .slice(0, 120);
  return sanitized || `resume.${extension}`;
}

function getResumeMimeType(extension: string) {
  if (extension === "pdf") return "application/pdf";
  if (extension === "doc") return "application/msword";
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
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
      { error: "Too many application attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
    );
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.startsWith("multipart/form-data;")) {
    return NextResponse.json({ error: "Submit the application with its resume attachment." }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return NextResponse.json({ error: "The application is too large. Resume files must be 5 MB or smaller." }, { status: 413 });
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return NextResponse.json({ error: "The application could not be read." }, { status: 400 });
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_REQUEST_BYTES) {
      await reader.cancel();
      return NextResponse.json({ error: "The application is too large. Resume files must be 5 MB or smaller." }, { status: 413 });
    }
    chunks.push(value);
  }

  let formData: FormData;
  try {
    const boundedRequest = new Request(request.url, {
      method: "POST",
      headers: { "content-type": request.headers.get("content-type") ?? "" },
      body: Buffer.concat(chunks, totalBytes),
    });
    formData = await boundedRequest.formData();
  } catch {
    return NextResponse.json({ error: "The application form could not be read. Please try again." }, { status: 400 });
  }

  if (getSingleText(formData, "website")?.trim()) {
    return NextResponse.json({ error: "This request could not be accepted." }, { status: 400 });
  }

  const identity = leadIdentitySchema.safeParse({
    name: getSingleText(formData, "fullName"),
    email: getSingleText(formData, "email"),
    phone: getSingleText(formData, "phone"),
  });
  const institute = instituteSchema.safeParse(getSingleText(formData, "institute"));
  const programSlug = getSingleText(formData, "programSlug");
  const program = programSlug ? getCareerProgram(programSlug) : undefined;
  const resumeEntries = formData.getAll("resume");

  if (!identity.success || !institute.success || !program || resumeEntries.length !== 1 || typeof resumeEntries[0] === "string") {
    return NextResponse.json(
      { error: "Check the required details, selected program and resume file, then try again." },
      { status: 400 },
    );
  }

  const resume = resumeEntries[0];
  if (!(resume instanceof File) || resume.size === 0 || resume.size > MAX_RESUME_BYTES) {
    return NextResponse.json(
      { error: "Upload a non-empty PDF, DOC or DOCX resume no larger than 5 MB." },
      { status: resume instanceof File && resume.size > MAX_RESUME_BYTES ? 413 : 400 },
    );
  }

  const extension = resume.name.split(".").pop()?.toLowerCase() ?? "";
  if (!Object.prototype.hasOwnProperty.call(RESUME_TYPES, extension) || !RESUME_TYPES[extension].includes(resume.type.toLowerCase())) {
    return NextResponse.json({ error: "Resume must be a PDF, DOC or DOCX file with a matching file type." }, { status: 400 });
  }

  const resumeContent = Buffer.from(await resume.arrayBuffer());
  if (!validateResumeContent(extension, resumeContent)) {
    return NextResponse.json({ error: "The resume contents do not match a supported PDF, DOC or DOCX file." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.LEAD_EMAIL_FROM;
  const recipient = process.env.CAREERS_EMAIL;
  if (!apiKey || !sender || !recipient) {
    return NextResponse.json({ error: "Application delivery is not configured yet. Please try again later." }, { status: 503 });
  }

  const submittedAt = new Date();
  const submittedAtText = submittedAt.toISOString();
  const fields: Array<[string, string]> = [
    ["Applicant Full Name", identity.data.name],
    ["Email Address", identity.data.email],
    ["Phone Number", identity.data.phone],
    ["Selected Program", program.title],
    ["Institute Name", institute.data],
    ["Application submitted at (UTC)", submittedAtText],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#17243a;max-width:680px"><h1 style="color:#101b2d">New Internship Application</h1><table style="border-collapse:collapse;width:100%">${fields.map(([label, value]) => `<tr><th align="left" style="padding:10px;border-bottom:1px solid #e4eaf2;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px;border-bottom:1px solid #e4eaf2;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}</table></div>`;
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: identity.data.email,
      subject: `New Internship Application – ${program.title}`,
      html,
      text,
      attachments: [{
        filename: getSafeFilename(resume.name, extension),
        content: resumeContent,
        contentType: getResumeMimeType(extension),
      }],
    });
    if (result.error || !result.data?.id) {
      return NextResponse.json({ error: "We could not deliver your application. Please try again later." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "We could not deliver your application. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
