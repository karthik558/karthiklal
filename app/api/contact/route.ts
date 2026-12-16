import { NextRequest, NextResponse } from "next/server"
import { contactSchema } from "@/lib/contact"
import { getClientKey, rateLimit } from "@/lib/rate-limit"

export const runtime = "edge"

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]!)

const wait = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

async function sendWithRetry(payload: Record<string, unknown>) {
  // Resend can accept a message even if its response times out.
  const idempotencyKey = crypto.randomUUID()
  let lastStatus = 503
  let lastErrorMessage = ""

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8_000)

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      if (response.ok) return response.json()

      lastStatus = response.status
      const errorJson = (await response.json().catch(() => ({}))) as { message?: string }
      lastErrorMessage = errorJson.message || response.statusText
      if (response.status < 500 && response.status !== 429) break
    } catch (error) {
      if (attempt === 2) throw error
    } finally {
      clearTimeout(timeout)
    }

    await wait(250 * (2 ** attempt))
  }

  throw new Error(`Email provider error (${lastStatus}): ${lastErrorMessage || "Service unavailable"}`)
}

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID()
  const clientKey = getClientKey(request)
  const limit = rateLimit(`contact:${clientKey}`, 15, 10 * 60 * 1000)

  if (!limit.allowed) {
    console.warn(JSON.stringify({ event: "contact_rate_limited", requestId }))
    return NextResponse.json(
      { error: "Too many messages. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter), "Cache-Control": "no-store" },
      },
    )
  }

  let rawBody: unknown
  try {
    rawBody = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid request format." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    )
  }

  const parsed = contactSchema.safeParse(rawBody)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json(
      { error: firstIssue?.message || "Please check the form fields and try again." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    )
  }

  if (parsed.data.website) {
    console.info(JSON.stringify({ event: "contact_bot_filtered", requestId }))
    return NextResponse.json({ message: "Message received." })
  }

  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL || !(process.env.TO_EMAIL || process.env.RESEND_TO_EMAIL)) {
    console.error(JSON.stringify({ event: "contact_configuration_error", requestId }))
    return NextResponse.json(
      { error: "Messaging is temporarily unavailable. Please email us directly." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    )
  }

  const { name, email, mobile, subject, message } = parsed.data
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message)

  const receivedAt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date())

  const html = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
      </head>
      <body style="margin:0;background:#edf8ff;color:#101225;font-family:Arial,Helvetica,sans-serif;">
        <div style="padding:24px 14px;">
          <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" style="margin:auto;max-width:580px;table-layout:fixed;background:#fff;border:2px solid #101225;border-radius:24px;box-shadow:-4px 5px #101225;overflow-wrap:anywhere;word-break:break-word;">
            <tr>
              <td style="padding:24px;background-color:#a7e4f7;background-image:radial-gradient(#85cce3 1px,transparent 1px);background-size:7px 7px;border-radius:21px 21px 0 0;border-bottom:2px solid #101225;color:#101225;">
                <span style="display:inline-block;padding:6px 12px;background:#ffd040;border:2px solid #101225;border-radius:24px;font-size:12px;font-weight:bold;letter-spacing:1px;">KARTHIK LAL &nbsp; / &nbsp; INBOX</span>
                <h1 style="margin:16px 0 0;font:900 28px/1.15 'Arial Black',Arial,sans-serif;">${safeSubject}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;font-size:16px;line-height:1.5;color:#101225;">
                <strong style="font-size:20px;">${safeName}</strong><br>
                <a href="mailto:${safeEmail}" style="color:#174e84;">${safeEmail}</a>
                ${mobile ? `<br><strong style="font-size:12px;">MOBILE</strong> &nbsp;<a href="tel:${mobile.replace(/[^+0-9]/g, "")}" style="color:#174e84;">${escapeHtml(mobile)}</a>` : ""}
                <div style="margin:20px 0 24px;padding:16px;background:#fff5d9;border:2px solid #101225;border-radius:18px 18px 18px 3px;color:#101225;">${safeMessage.replace(/\r\n?|\n/g, "<br>")}</div>
                <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display:inline-block;padding:11px 22px;border:2px solid #101225;border-radius:30px;box-shadow:-3px 4px #101225;background:#ffd040;color:#101225;font-weight:bold;text-decoration:none;">Reply to sender &nbsp; &rarr;</a>
              </td>
            </tr>
            <tr>
              <td style="border-top:2px dashed #b2bbcf;padding:16px 20px;text-align:center;color:#414960;font-size:13px;line-height:1.6;">
                <a href="https://karthiklal.in" style="color:#174e84;font-weight:bold;">karthiklal.in</a> &nbsp; &bull; &nbsp; ${receivedAt} IST
              </td>
            </tr>
          </table>
        </div>
      </body>
    </html>
  `

  try {
    const result = await sendWithRetry({
      from: process.env.FROM_EMAIL,
      to: process.env.TO_EMAIL || process.env.RESEND_TO_EMAIL,
      subject: `Portfolio inquiry: ${subject}`,
      html,
      reply_to: email,
    })

    console.info(JSON.stringify({
      event: "contact_sent",
      requestId,
      messageId: typeof result?.id === "string" ? result.id : undefined,
    }))
    return NextResponse.json({ message: "Message sent successfully." })
  } catch (error) {
    console.error(JSON.stringify({
      event: "contact_provider_error",
      requestId,
      error: error instanceof Error ? error.message : "UnknownError",
    }))
    return NextResponse.json(
      { error: "The message could not be sent right now. Please try again later." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    )
  }
}
