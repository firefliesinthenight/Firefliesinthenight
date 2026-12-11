import { youtubeSubscribeUrl } from "@/lib/social";

// On-brand (gold, not YouTube red) "Subscribe on YouTube" pill. Opens the channel with
// YouTube's subscribe confirmation already showing.
export default function SubscribeButton({
  className = "",
  compactBelow2xl = false,
}: {
  className?: string;
  // Icon only below the 2xl breakpoint, where the desktop nav is tight.
  compactBelow2xl?: boolean;
}) {
  return (
    <a
      href={youtubeSubscribeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-night-950 transition-colors hover:bg-gold-300 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
      <span className={compactBelow2xl ? "sr-only 2xl:not-sr-only" : undefined}>Subscribe</span>
    </a>
  );
}
