import { timingSafeEqual } from "node:crypto";
import { connect } from "node:tls";

export const runtime = "nodejs";
export const maxDuration = 30;

const APPROVAL_EMAIL = "barryvs@bitcorpinc.com";
const SMTP_HOST = "smtpout.secureserver.net";
const ADMIN_URL = "https://bitcorp-oak-street-loft.bitcorp-inc-1753.chatgpt.site/admin";
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

interface ReservationRequest {
  id: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  email: string;
  guestCount: number;
  notes: string;
}

function reply(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

function constantTimeEquals(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function isDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function validRequest(body: unknown): body is ReservationRequest {
  if (!body || typeof body !== "object") return false;
  const x = body as Partial<ReservationRequest>;
  return typeof x.id === "string" && /^[0-9a-f-]{36}$/.test(x.id) &&
    isDate(x.checkIn) && isDate(x.checkOut) && x.checkOut > x.checkIn &&
    typeof x.guestName === "string" && x.guestName.trim().length > 0 && x.guestName.length <= 100 &&
    typeof x.email === "string" && x.email.length <= 200 && emailPattern.test(x.email) &&
    typeof x.guestCount === "number" && Number.isInteger(x.guestCount) && x.guestCount >= 1 && x.guestCount <= 99 &&
    typeof x.notes === "string" && x.notes.length <= 1000;
}

function messageText(x: ReservationRequest) {
  return [
    "A new reservation is awaiting approval for The BitCorp Loft at Oak Street.",
    "",
    "Guest: " + x.guestName,
    "Email: " + x.email,
    "Check-in: " + x.checkIn,
    "Checkout: " + x.checkOut,
    "Number of guests: " + x.guestCount,
    "Notes: " + (x.notes || "None"),
    "Request code: " + x.id,
    "",
    "Approve or decline the request in the secured administrator portal:",
    ADMIN_URL,
    "",
    "Dates are held pending approval. This is not a confirmed stay.",
  ].join("\r\n");
}

async function sendViaGodaddy(user: string, password: string, x: ReservationRequest) {
  const socket = connect({
    host: SMTP_HOST,
    port: 465,
    servername: SMTP_HOST,
    rejectUnauthorized: true,
    minVersion: "TLSv1.2",
  });
  socket.setEncoding("utf8");
  socket.setTimeout(8000, () => socket.destroy(new Error("SMTP timeout")));

  type SmtpResponse = { code: number; lines: string[] };
  let buffer = "", lines: string[] = [];
  let failed: Error | null = null;
  const queue: SmtpResponse[] = [];
  let waiter: { resolve: (response: SmtpResponse) => void; reject: (error: Error) => void } | null = null;
  const fail = (err: Error) => {
    failed = err;
    const pending = waiter;
    waiter = null;
    if (pending) pending.reject(err);
  };
  socket.on("error", fail);
  socket.on("close", () => fail(new Error("SMTP connection closed")));
  socket.on("data", (chunk: string) => {
    buffer += chunk;
    if (buffer.length > 65536) {
      socket.destroy(new Error("SMTP response too large"));
      return;
    }
    let idx: number;
    while ((idx = buffer.indexOf("\r\n")) >= 0) {
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      lines.push(line);
      if (/^\d{3} /.test(line)) {
        const response = { code: Number(line.slice(0, 3)), lines };
        lines = [];
        const pending = waiter;
        waiter = null;
        if (pending) pending.resolve(response);
        else queue.push(response);
      }
    }
  });
  function readReply() {
    if (failed) return Promise.reject(failed);
    if (queue.length) return Promise.resolve(queue.shift()!);
    return new Promise<SmtpResponse>((resolve, reject) => { waiter = { resolve, reject }; });
  }
  async function expect(codes: number[]) {
    const response = await readReply();
    if (!codes.includes(response.code)) throw new Error("SMTP rejected command: " + response.code);
    return response;
  }
  async function command(value: string, codes: number[]) {
    socket.write(value + "\r\n");
    return expect(codes);
  }
  const deadline = setTimeout(() => socket.destroy(new Error("SMTP deadline exceeded")), 18000);

  try {
    // The server must first send its greeting over a verified TLS connection.
    await expect([220]);
    const hello = await command("EHLO bitcorpinc.com", [250]);
    const supportsPlain = hello.lines.some((line) => /AUTH(?:=|\s).*\bPLAIN\b/i.test(line));
    if (supportsPlain) {
      await command("AUTH PLAIN " + Buffer.from("\0" + user + "\0" + password).toString("base64"), [235]);
    } else {
      await command("AUTH LOGIN", [334]);
      await command(Buffer.from(user).toString("base64"), [334]);
      await command(Buffer.from(password).toString("base64"), [235]);
    }
    await command("MAIL FROM:<" + user + ">", [250]);
    await command("RCPT TO:<" + APPROVAL_EMAIL + ">", [250, 251]);
    await command("DATA", [354]);
    const encodedBody = Buffer.from(messageText(x), "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") ?? "";
    const email = [
      "From: BitCorp Loft <" + user + ">",
      "To: <" + APPROVAL_EMAIL + ">",
      "Reply-To: <" + x.email + ">",
      "Subject: Loft reservation request: " + x.checkIn + " to " + x.checkOut,
      "Date: " + new Date().toUTCString(),
      "Message-ID: <loft-" + x.id + "@bitcorpinc.com>",
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      encodedBody,
      ".",
    ].join("\r\n");
    await command(email, [250]);
    // Acceptance of the DATA transaction confirms submission, not inbox delivery.
    socket.end("QUIT\r\n");
  } finally {
    clearTimeout(deadline);
    socket.destroy();
  }
}

export async function POST(request: Request) {
  const secret = process.env.LOFT_MAIL_RELAY_SECRET;
  const user = process.env.LOFT_SMTP_USER;
  const password = process.env.LOFT_SMTP_PASSWORD;
  if (!secret || !user || !password || !emailPattern.test(user)) {
    return reply({ accepted: false, error: "Mail relay is not configured." }, 503);
  }
  const supplied = request.headers.get("authorization") ?? "";
  if (!constantTimeEquals(supplied, "Bearer " + secret)) {
    return reply({ accepted: false, error: "Unauthorized." }, 401);
  }
  if (Number(request.headers.get("content-length") || 0) > 8192) {
    return reply({ accepted: false, error: "Request too large." }, 413);
  }
  try {
    const bodyText = await request.text();
    if (bodyText.length > 8192) return reply({ accepted: false, error: "Request too large." }, 413);
    const body: unknown = JSON.parse(bodyText);
    if (!validRequest(body)) return reply({ accepted: false, error: "Invalid reservation request." }, 400);
    await sendViaGodaddy(user, password, body);
    return reply({ accepted: true });
  } catch {
    // Do not log SMTP credentials or guest contact details.
    return reply({ accepted: false, error: "Email submission could not be completed." }, 502);
  }
}
