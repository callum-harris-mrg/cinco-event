import data from "../../../dataa.json";
import { SiteHeader } from "../_components/SiteHeader";
import { SocialFooter } from "../_components/SocialFooter";

type FaqItem = { question: string; answer: string };

export default function FaqPage() {
  const items = (data as { faq?: FaqItem[] }).faq ?? [];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <SiteHeader />

      <main className="flex-1 px-6 py-12">
        <h1 className="text-center text-2xl font-extrabold tracking-tight md:text-3xl">
          FAQ
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm font-medium text-black/70">
          Common questions about the event.
        </p>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-black/10 border-y border-black/10">
          {items.map((item) => (
            <section key={item.question} className="py-8 first:pt-0 last:pb-0">
              <h2 className="text-base font-extrabold text-black">
                {item.question}
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-black/80">
                {item.answer}
              </p>
            </section>
          ))}
        </div>
      </main>

      <footer className="mt-auto w-full">
        <SocialFooter />
      </footer>
    </div>
  );
}
