import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import EmailSignup from "@/components/EmailSignup";
import SubscribeButton from "@/components/SubscribeButton";
import { firesideTalksPlaylistUrl } from "@/lib/social";

export const metadata: Metadata = {
  title: "Podcast — Fireside Talks",
  description:
    "Ahmad Abrar talks by the fire about the life behind the songs: family, marriage, faith, work, and starting over.",
};

// The introduction talk is the first fireside piece; new episodes go into
// the "Fireside Talks | Ahmad Abrar" YouTube playlist, linked below, so this
// page never goes stale between site updates.
const introVideoId = "1g0i20Cd4RY";

export default function PodcastPage() {
  return (
    <Container className="py-14 sm:py-20">
      <PageIntro
        title="Fireside Talks"
        intro="Ahmad talks by the fire about the life behind the songs: family, marriage, faith, work, and starting over."
      />

      <div className="mt-10 max-w-3xl sm:mt-14">
        <p className="font-nav text-[12px] uppercase tracking-[0.16em] text-gold-400">Start here</p>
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
