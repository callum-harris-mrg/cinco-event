import { NextResponse } from "next/server";
import { appendFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

type TicketClickEvent = {
  ticketType: string;
  ticketUrl: string;
  ts?: string;
  userAgent?: string | null;
  referrer?: string | null;
};

function isValid(input: any): input is TicketClickEvent {
  return (
    input &&
    typeof input === "object" &&
    typeof input.ticketType === "string" &&
    input.ticketType.length > 0 &&
    typeof input.ticketUrl === "string" &&
    input.ticketUrl.length > 0
  );
}

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!isValid(body)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const logPath = path.join(process.cwd(), "ticket-clicks.log");
  const ua = req.headers.get("user-agent");
  const referer = req.headers.get("referer");

  const event = {
    ...body,
    ts: body.ts ?? new Date().toISOString(),
    userAgent: body.userAgent ?? ua,
    referrer: body.referrer ?? referer,
    ip:
      req.headers.get("x-forwarded-for") ??
      req.headers.get("x-real-ip") ??
      null,
  };

  await appendFile(logPath, `${JSON.stringify(event)}\n`, "utf8");

  return NextResponse.json({ ok: true });
}

