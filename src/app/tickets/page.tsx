"use client";

import type { ReactNode } from "react";
import data from "../../../dataa.json";
import { SiteHeader } from "../_components/SiteHeader";
import { SocialFooter } from "../_components/SocialFooter";

type Ticket = {
  type: string;
  price?: string;
  url: string;
  status?: string;
  minimumGuests?: number;
  description?: string[];
  includes?: string[];
};

function badgeColorForIndex(idx: number) {
  if (idx % 3 === 0) return "bg-fuchsia-500 text-white";
  if (idx % 3 === 1) return "bg-yellow-400 text-black";
  return "bg-sky-400 text-black";
}

function ticketLines(ticket: Ticket): string[] {
  const lines = ticket.description ?? ticket.includes ?? [];
  if (lines.length) {
    return lines.map((s) => s.trim()).filter(Boolean);
  }
  if (ticket.status) {
    return ticket.status
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (typeof ticket.minimumGuests === "number") {
    return [`Min ${ticket.minimumGuests} guests.`];
  }
  return ["Limited availability."];
}

async function logTicketClick(input: {
  ticketType: string;
  ticketUrl: string;
}): Promise<void> {
  const payload = {
    ticketType: input.ticketType,
    ticketUrl: input.ticketUrl,
    ts: new Date().toISOString(),
    referrer: document.referrer || null,
    userAgent: navigator.userAgent || null,
  };

  try {
    const body = JSON.stringify(payload);

    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/ticket-click", blob);
      return;
    }

    await fetch("/api/ticket-click", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // best-effort tracking; never block navigation
  }
}

/** Jagged starburst / seal shape (matches reference badge style). */
function PriceBurst({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <div
      className={`relative flex h-28 w-28 items-center justify-center shadow-sm ${className}`}
      style={{
        clipPath:
          "polygon(50% 0%, 61% 9%, 72% 4%, 72% 16%, 86% 12%, 82% 26%, 96% 28%, 88% 40%, 100% 50%, 88% 60%, 96% 72%, 82% 74%, 86% 88%, 72% 84%, 72% 96%, 61% 91%, 50% 100%, 39% 91%, 28% 96%, 28% 84%, 14% 88%, 18% 74%, 4% 72%, 12% 60%, 0% 50%, 12% 40%, 4% 28%, 18% 26%, 14% 12%, 28% 16%, 28% 4%, 39% 9%)",
      }}
    >
      <span className="-rotate-[8deg] text-xl font-extrabold tracking-tight">
        {children}
      </span>
    </div>
  );
}

function TicketCard({ ticket, index }: { ticket: Ticket; index: number }) {
  const lines = ticketLines(ticket);

  return (
    <div className="flex h-full w-full max-w-[280px] flex-col items-center text-center">
      <PriceBurst className={badgeColorForIndex(index)}>
        {ticket.price ?? ""}
      </PriceBurst>

      <div className="mt-6 text-base font-extrabold tracking-tight text-black">
        {ticket.type}
      </div>
      <div className="mt-3 max-w-[240px] flex-1 space-y-2 text-sm font-normal leading-snug text-black">
        {lines.map((line, i) => (
          <p key={i} className="block">
            {line}
          </p>
        ))}
      </div>

      <a
        href={ticket.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-[44px] w-full max-w-[180px] shrink-0 items-center justify-center rounded-md bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/90"
        onClick={() =>
          void logTicketClick({ ticketType: ticket.type, ticketUrl: ticket.url })
        }
      >
        Buy Tickets
      </a>
    </div>
  );
}

export default function Tickets() {
  const tickets = (data.tickets ?? []) as Ticket[];
  const n = tickets.length;
  const fourthAlone = n === 4;

  return (
    <div className="min-h-screen bg-white text-black">
      <SiteHeader />

      <main className="px-6 py-14">
      <h1 className="text-center text-xl font-extrabold tracking-tight md:text-2xl">
        Admission and Packages
      </h1>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-14 md:grid-cols-3 md:items-stretch md:gap-x-12 md:gap-y-16">
        {tickets.map((t, idx) => (
          <div
            key={t.type}
            className={
              fourthAlone && idx === 3
                ? "flex h-full md:col-span-3 md:justify-center"
                : "flex h-full justify-center"
            }
          >
            <TicketCard ticket={t} index={idx} />
          </div>
        ))}
      </div>
      </main>

      <footer>
        <SocialFooter />
      </footer>
    </div>
  );
}
