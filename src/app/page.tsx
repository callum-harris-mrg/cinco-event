import Image from "next/image";
import Link from "next/link";
import data from "../../dataa.json";
import { Countdown } from "./_components/Countdown";
import { SiteHeader } from "./_components/SiteHeader";
import { SocialFooter } from "./_components/SocialFooter";

function formatTorontoDateLabel(dateLike: string) {
  const parsed = new Date(dateLike);
  if (Number.isNaN(parsed.getTime())) return dateLike;

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/Toronto",
  }).format(parsed);
}

export default function Home() {
  const event = data.event;
  const venue = data.venue;

  const countdownTargetUtc = "2026-05-05T21:00:00.000Z"; // 5:00 PM Toronto (EDT, UTC-4)

  return (
    <div className="min-h-screen bg-white text-black">
      <SiteHeader />

      <main>
        <section className="relative w-full overflow-hidden">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src="/gallery/porch.jpg"
                alt="The Porch rooftop patio"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
            </div>

            <div className="relative px-6 py-16 sm:px-10 sm:py-20">
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center text-white">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {event.title}
                </h1>

                <div className="mt-8">
                  <Countdown targetIsoUtc={countdownTargetUtc} />
                </div>

                <p className="mt-6 text-sm leading-relaxed text-white/90 sm:text-base">
                  {event.tagline}
                </p>

                <Link
                  href="/tickets"
                  className="mt-8 inline-flex items-center justify-center rounded bg-yellow-400 px-10 py-3 text-sm font-bold text-black shadow-sm hover:bg-yellow-300"
                >
                  Buy Tickets
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-6 py-14">
          <div className="mx-auto grid max-w-5xl gap-10 text-center md:grid-cols-3">
            <div className="flex flex-col items-center">
              <h2 className="text-xl font-extrabold">When</h2>
              <div className="mt-2 h-1 w-16 bg-yellow-400" />
              <div className="mt-4 text-sm font-semibold text-black/90">
                <div>{formatTorontoDateLabel(event.when)}</div>
                {"time" in event ? <div>{(event as any).time}</div> : null}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <h2 className="text-xl font-extrabold">Where</h2>
              <div className="mt-2 h-1 w-16 bg-yellow-400" />
              <div className="mt-4 text-sm font-semibold text-black/90">
                <div>{venue.name}</div>
                <div>{venue.address}</div>
              </div>
              <a
                className="mt-5 inline-flex items-center justify-center rounded bg-yellow-400 px-4 py-2 text-xs font-bold text-black hover:bg-yellow-300"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${venue.name} ${venue.address}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on map
              </a>
            </div>

            <div className="flex flex-col items-center">
              <h2 className="text-xl font-extrabold">What</h2>
              <div className="mt-2 h-1 w-16 bg-yellow-400" />
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm font-semibold text-black/90">
                {(Array.isArray(event.what) ? event.what : []).map(
                  (item: string) => (
                    <li key={item}>{item}</li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </section>

        <section className="w-full px-6 pb-16">
          <div className="overflow-hidden rounded-md border border-black/10 shadow-sm md:grid md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[260px]">
              <Image
                src="/gallery/porch.jpg"
                alt="The Porch rooftop patio"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-black px-6 py-10 text-center text-yellow-400 sm:px-10">
              <div className="mx-auto mb-6 relative h-16 w-16">
                <Image
                  src="/gallery/porch%20logo.png"
                  alt="The Porch"
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg font-extrabold sm:text-xl">
                Margaritas. Music. Mid-day Magic.
              </h3>

              <p className="mx-auto mt-5 max-w-md text-sm font-semibold leading-relaxed text-yellow-400/90">
                Dust off the sunglasses - the patio is officially open. We’re
                celebrating Cinco de Mayo with a full day of curated DJ sets,
                feature tequila cocktails, and that signature Porch energy you’ve
                been missing all winter.
              </p>

              <p className="mx-auto mt-5 max-w-md text-sm font-semibold leading-relaxed text-yellow-400/90">
                Whether you’re here for the tacos or the 360-degree CN Tower
                views - this is where summer begins.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full">
        <SocialFooter />
      </footer>
    </div>
  );
}
