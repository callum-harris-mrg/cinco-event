import Image from "next/image";
import data from "../../../dataa.json";
import { SiteHeader } from "../_components/SiteHeader";
import { SocialFooter } from "../_components/SocialFooter";

type GalleryItem = { src: string; alt: string };

export default function GalleryPage() {
  const items: GalleryItem[] = Array.isArray(data.gallery) ? data.gallery : [];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <SiteHeader />

      <main className="flex-1 px-6 py-12">
        <h1 className="text-center text-2xl font-extrabold tracking-tight md:text-3xl">
          Gallery
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm font-medium text-black/70">
          Moments from The Porch.
        </p>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.length === 0 ? (
            <p className="col-span-full text-center text-sm text-black/60">
              No gallery images in data yet.
            </p>
          ) : (
            items.map((item, i) => (
              <figure
                key={`${item.src}-${i}`}
                className="overflow-hidden rounded-lg border border-black/10 bg-black/5 shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <figcaption className="border-t border-black/10 bg-white px-3 py-2 text-center text-xs font-medium text-black/80">
                  {item.alt}
                </figcaption>
              </figure>
            ))
          )}
        </div>
      </main>

      <footer className="mt-auto w-full">
        <SocialFooter />
      </footer>
    </div>
  );
}
