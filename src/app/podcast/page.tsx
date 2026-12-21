import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import EmailSignup from "@/components/EmailSignup";
import SubscribeButton from "@/components/SubscribeButton";
import { firesideTalksPlaylistUrl } from "@/lib/social";
import { episodes } from "@/lib/episodes";

export const metadata: Metadata = {
  title: "Podcast — Fireside Talks",
  description:
    "Ahmad Abrar talks by the fire about the life behind the songs: family, marriage, faith, work, and starting over.",
};

// Episodes (src/lib/episodes.ts) lead, newest first; the introduction talk
// follows as the first fireside piece. The "Fireside Talks | Ahmad Abrar"
// YouTube playlist, linked below, always has every episode.
const introVideoId = "1g0i20Cd4RY";

export default function PodcastPage() {
  return (
    <Container className="py-14 sm:py-20">
      <PageIntro
        title="Fireside Talks"
        intro="Ahmad talks by the fire about the life behind the songs: family, marriage, faith, work, and starting over."
      />

      <div className="mt-10 max-w-3xl sm:mt-14">
        {episodes.length > 0 && (
          <section aria-labelledby="episodes-heading" className="mb-14">
            <p className="font-nav text-[12px] uppercase tracking-[0.16em] text-gold-400" id="episodes-heading">
              Episodes
            </p>
            <ul className="mt-4 space-y-12">
              {episodes.map((ep) => (
                <li key={ep.youtubeId}>
                  <h2 className="font-display text-2xl text-cream-100">{ep.title}</h2>
                  <p className="mt-1 text-sm text-cream-300/80">{ep.dateLabel}</p>
                  {ep.description && <p className="mt-2 text-cream-200">{ep.description}</p>}
                  <div className="mt-4">
                    <YouTubeEmbed youtubeId={ep.youtubeId} title={`${ep.title} — Fireside Talks`} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="font-nav text-[12px] uppercase tracking-[0.16em] text-gold-400">Where it started</p>
        <h2 className="mt-2 font-display text-2xl text-cream-100">I&apos;ve Never Grabbed the Microphone</h2>
        <div className="mt-4">
          <YouTubeEmbed youtubeId={introVideoId} title="I've Never Grabbed the Microphone — Fireside Talks" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={firesideTalksPlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/60 px-4 py-2 text-sm font-semibold text-gold-300 transition-colors hover:border-gold-300 hover:text-gold-200"
          >
            All episodes on YouTube <span aria-hidden="true">&#8599;</span>
          </a>
          <SubscribeButton />
        </div>

        <div className="mt-12">
          <EmailSignup heading="Get each new talk by email" />
        </div>
      </div>
    </Container>
  );
}
