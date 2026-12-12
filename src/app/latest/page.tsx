import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import ReleaseCarousel from "@/components/ReleaseCarousel";
import ShareButton from "@/components/ShareButton";
import StreamingLinks from "@/components/StreamingLinks";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import EmailSignup from "@/components/EmailSignup";
import SubscribeButton from "@/components/SubscribeButton";
import { getReleases } from "@/lib/releases";
import { thisWeek } from "@/lib/thisWeek";

export const metadata: Metadata = {
  title: "Latest",
  description: "This week's songs, new fireside talks, and every release from Ahmad Abrar.",
};

export const revalidate = 3600;

export default function LatestPage() {
  const releases = getReleases();
  const featured = thisWeek.songSlugs
    .map((slug) => releases.find((r) => r.slug === slug))
    .filter((r) => r !== undefined);

  return (
    <Container className="py-14 sm:py-20">
      <PageIntro
        title="Latest"
        intro="This week's songs first, then the fireside talks, then everything released so far."
      />

      {featured.length > 0 && (
        <section aria-labelledby="this-week" className="mt-10 sm:mt-14">
          <h2 id="this-week" className="font-display text-2xl text-cream-100 sm:text-3xl">
            {thisWeek.label}
          </h2>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            {featured.map((r) => (
              <article key={r.slug}>
                {r.youtubeId && <YouTubeEmbed youtubeId={r.youtubeId} title={r.title} />}
                <h3 className="mt-4 font-display text-xl text-cream-100">{r.title}</h3>
                {r.description && (
                  <p className="mt-1 font-body italic text-cream-300">{r.description}</p>
                )}
                {r.links.length > 0 && <StreamingLinks links={r.links} />}
              </article>
            ))}
          </div>
          <div className="mt-6">
            <SubscribeButton />
          </div>
        </section>
      )}

      <section aria-labelledby="fireside" className="mt-14 max-w-3xl">
        <h2 id="fireside" className="font-display text-2xl text-cream-100 sm:text-3xl">
          Fireside Talks
        </h2>
        <p className="mt-2 font-body text-cream-300">
          The stories behind the songs, told by the fire.{" "}
          <Link href="/podcast" className="text-gold-300 underline-offset-4 hover:underline">
            Watch the podcast &rarr;
          </Link>
        </p>
      </section>

      <div className="mt-14 max-w-3xl">
        <EmailSignup />
      </div>

      {releases.length > 0 && (
        <section aria-labelledby="all-releases" className="mt-14 max-w-3xl">
          <h2 id="all-releases" className="font-display text-2xl text-cream-100 sm:text-3xl">
            All releases
          </h2>
          <div className="mt-6">
            <ReleaseCarousel releases={releases} />
          </div>
          <div className="mt-5">
            <ShareButton title={`${featured[0]?.title ?? releases[0].title} — Fireflies in the Night`} />
          </div>
        </section>
      )}
    </Container>
  );
}
