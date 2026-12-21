// Fireside Talks episodes shown on /podcast, newest first. Add each new
// episode here once its YouTube video is public (youtubeId from the watch URL).
export type Episode = {
  title: string;
  dateLabel: string;
  youtubeId: string;
  description?: string;
};

export const episodes: Episode[] = [
  {
    title: "Home Every Night",
    dateLabel: "December 20, 2026",
    youtubeId: "RiubtapI9UY",
  },
  {
    title: "Who Carries the Carriers",
    dateLabel: "December 17, 2026",
    youtubeId: "_3FQPILg2Qw",
    description: "The people who hold everyone else up, and who holds them.",
  },
];
