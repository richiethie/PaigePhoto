import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { aboutPhoto } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "I’m Paige, a mom of five and the photographer behind Paige Rebbecca Photography in downtown Plymouth, Wisconsin.",
};

export default function AboutPage() {
  return (
    <main className="px-5 pt-28 pb-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Photo photo={aboutPhoto} className="aspect-[4/5] w-full" />
        </Reveal>
        <Reveal delay={90}>
          <p className="text-xs tracking-[0.28em] text-stone-500 uppercase">
            A little about me
          </p>
          <h1 className="mt-3 font-serif text-6xl">Hey, I’m Paige!</h1>
          <div className="mt-6 space-y-4 text-lg leading-8 text-stone-600">
            <p>
              I’m the face behind Paige Rebbecca Photography, a mom of five,
              and someone who genuinely loves capturing life’s little moments.
            </p>
            <p>
              I know firsthand how quickly life changes, how fast kids grow,
              and how important it is to have photos to look back on. That’s a
              big part of why I love what I do!
            </p>
            <p>
              My photography style is warm, natural, and relaxed. I’m all about
              real smiles, genuine connections, and those little in-between
              moments that make your photos feel like you.
            </p>
            <p>
              Whether we’re chasing the kids around, celebrating a new baby, or
              capturing a special milestone, I want your session to feel
              comfortable, fun, and stress-free.
            </p>
            <p>
              My studio is located in downtown Plymouth, Wisconsin, but I also
              love outdoor sessions and capturing memories right in the comfort
              of your home.
            </p>
            <p>
              At the end of the day, I want you to have more than just pretty
              pictures. I want you to have memories you’ll cherish for years to
              come.
            </p>
            <p>I can’t wait to meet you!</p>
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-block bg-stone-950 px-6 py-3 text-xs tracking-[0.2em] text-white uppercase"
          >
            Contact Paige
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
