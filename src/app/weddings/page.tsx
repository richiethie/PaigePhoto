import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { portfolio, wedding } from "@/lib/content";
import { pageShare } from "@/lib/site";

const title = "Wedding photographer in Plymouth, WI";
const description =
  "Wedding and elopement photography by Paige Rebbecca Photography. Packages start at $1,200.";

export const metadata: Metadata = {
  title,
  description,
  ...pageShare("/weddings", title, description),
};

export default function WeddingsPage() {
  const photos =
    portfolio.find((section) => section.id === "weddings")?.galleries.flatMap(
      (gallery) => gallery.photos,
    ) ?? [];

  return (
    <main className="pt-28 pb-20">
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr]">
        <Reveal>
          <p className="text-xs tracking-[0.28em] text-stone-500 uppercase">
            Weddings & elopements
          </p>
          <h1 className="mt-3 font-serif text-6xl leading-tight">
            Weddings and elopements.
          </h1>
          <p className="mt-6 max-w-xl leading-7 text-stone-600">
            {wedding.summary}
          </p>
          <p className="mt-4 text-sm tracking-[0.16em] uppercase">
            {wedding.price}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block bg-stone-950 px-6 py-3 text-xs tracking-[0.2em] text-white uppercase"
          >
            Ask about your date
          </Link>
        </Reveal>
        <Reveal delay={90}>
          <Photo photo={wedding.photo} labeled={false} className="aspect-[4/5] w-full" />
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal key={photo.id} delay={(index % 3) * 80}>
              <Photo
                photo={photo}
                labeled={false}
                uncropped
                className="w-full"
              />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
