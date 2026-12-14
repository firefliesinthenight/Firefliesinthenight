// New work Ahmad wants surfaced as soon as it's ready — music, videos,
// anything that isn't an essay/memoir chapter/community piece. Newest first;
// the homepage and /latest both read `releases[0]` as "the current release".
// /latest shows the full list as a carousel (ReleaseCarousel) — released and
// upcoming side by side — so adding the next one is just a new entry here.
//
// `youtubeId` is optional so an "upcoming" entry can be announced before a
// video exists (renders a "Coming soon" slot instead of a player).
//
// `links` stays empty until real streaming URLs (Spotify, Apple Music,
// etc.) are confirmed — the ones here were copied from each song's public
// DistroKid HyperFollow page on Dec 11, 2026. Never guess at those, a wrong link sends
// people to the wrong place. The page falls back to "coming soon" until
// they're added here.
export type Release = {
  slug: string;
  title: string;
  status: "released" | "upcoming";
  // "song" releases also appear on /music; "video" (intro, shorts) only on /latest.
  kind: "song" | "video";
  dateLabel: string;
  youtubeId?: string;
  // Square cover art (in /public). Shown in place of the video slot until a
  // youtubeId exists, so an upcoming release isn't an empty box.
  cover?: string;
  description?: string;
  links: { label: string; href: string }[];
  // Songs with a releaseDate switch themselves from "upcoming" to "released"
  // at that moment (US Eastern midnight), and pick up `afterRelease` — so
  // "Pre-save" becomes "Listen now" on release day without a new deploy.
  // Pages that read releases revalidate hourly (see getReleases callers).
  releaseDate?: string;
  afterRelease?: Partial<Pick<Release, "dateLabel" | "description" | "links" | "youtubeId">>;
};

// Order is computed by getReleases(): the newest song that is out leads;
// before any dated song is out, the soonest upcoming one leads. So Two Cups
// of Tea leads until Oct 23, then Beauty in the Fade takes the top spot.
// Once a song's YouTube video exists, add its youtubeId here.
const allReleases: Release[] = [
  // Dec 5 2026: every song on the YouTube channel, newest first.
  // Descriptions are one sung line from each song.
  {
    slug: "i-know-who-i-am-not",
    kind: "song",
    title: "I Know Who I Am Not",
    status: "released",
    releaseDate: "2026-12-05T00:59:00-05:00",
    dateLabel: "Song \u00b7 December 5, 2026",
    youtubeId: "_FQpanYZS_M",
    description: "“I know Whose I am.”",
    links: [],
  },
  {
    slug: "fighting-over-you",
    kind: "song",
    title: "Fighting Over You",
    status: "released",
    releaseDate: "2026-12-04T00:58:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "djuoOdNGHuM",
    description: "“How do I fight God over you?”",
    links: [],
  },
  {
    slug: "you-got-into-my-bones",
    kind: "song",
    title: "You Got Into My Bones",
    status: "released",
    releaseDate: "2026-12-04T00:57:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "wRL7fKWNzmw",
    description: "“And the bones began to sing.”",
    links: [],
  },
  {
    slug: "i-adore-her",
    kind: "song",
    title: "I Adore Her",
    status: "released",
    releaseDate: "2026-12-04T00:56:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "_F0XsLeRotE",
    description: "“She would call me her Rock of Gibraltar.”",
    links: [],
  },
  {
    // The Family Version: the I Adore Her cut built on the real Nikah and
    // Walima footage. Shows "Coming soon" until its YouTube upload exists;
    // then set youtubeId and flip status to "released".
    slug: "i-adore-her-family-version",
    kind: "video",
    title: "I Adore Her (The Family Version)",
    status: "upcoming",
    dateLabel: "Video · The Family Version",
    description: "The same song, told with our real wedding footage.",
    links: [],
  },
  {
    slug: "the-creator-and-the-created",
    kind: "song",
    title: "The Creator & The Created",
    status: "released",
    releaseDate: "2026-12-04T00:55:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "luaKW7xz1BI",
    description: "“A firefly mistook its flicker for the sun.”",
    links: [],
  },
  {
    slug: "ask-nat",
    kind: "song",
    title: "Ask Nat",
    status: "released",
    releaseDate: "2026-12-04T00:54:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "30oQ8r77mOs",
    description: "“Before rebellion — a child.”",
    links: [],
  },
  {
    slug: "huqq-struck",
    kind: "song",
    title: "Huqq Struck",
    status: "released",
    releaseDate: "2026-12-04T00:53:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "Oznp6kBpk3c",
    description: "“No crowd can crown her.”",
    links: [],
  },
  {
    slug: "father-link-in-the-chain",
    kind: "song",
    title: "Father — Link in the Chain",
    status: "released",
    releaseDate: "2026-12-04T00:52:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "rxHmdSGIZHg",
    description: "“The chain remains.”",
    links: [],
  },
  {
    slug: "you-saw-it-all",
    kind: "song",
    title: "You Saw It All",
    status: "released",
    releaseDate: "2026-12-04T00:51:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "pi8PWFB3cbA",
    description: "“Never any veil between us.”",
    links: [],
  },
  {
    slug: "the-reed",
    kind: "song",
    title: "The Reed",
    status: "released",
    releaseDate: "2026-12-04T00:50:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "_LRhNCLe2Z8",
    description: "“Empty is the instrument.”",
    links: [],
  },
  {
    slug: "nat-turner-and-netanyahu",
    kind: "song",
    title: "Nat Turner & Netanyahu",
    status: "released",
    releaseDate: "2026-12-04T00:49:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "WDgrhB7YOkQ",
    description: "“Which side of history?”",
    links: [],
  },
  {
    slug: "theres-nothing-left-of-me",
    kind: "song",
    title: "There’s Nothing Left of Me",
    status: "released",
    releaseDate: "2026-12-04T00:48:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "F3TYmszE_qI",
    description: "“I went fast. I went alone.”",
    links: [],
  },
  {
    slug: "im-yours",
    kind: "song",
    title: "I’m Yours",
    status: "released",
    releaseDate: "2026-12-04T00:47:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "Kv2aT5cZj1c",
    description: "“I come walking. You come running.”",
    links: [],
  },
  {
    slug: "polish-dont-paint",
    kind: "song",
    title: "Polish Don’t Paint",
    status: "released",
    releaseDate: "2026-12-04T00:46:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "iZJqHBQQF7k",
    description: "“Nothing on the wall but You.”",
    links: [],
  },
  {
    slug: "who-taught-me-beauty",
    kind: "song",
    title: "Who Taught Me Beauty",
    status: "released",
    releaseDate: "2026-12-04T00:45:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "e1IZrBrXGSM",
    description: "“How much You loved, I never knew.”",
    links: [],
  },
  {
    slug: "the-weight-of-this-water",
    kind: "song",
    title: "The Weight of This Water",
    status: "released",
    releaseDate: "2026-12-04T00:44:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "SSoX6omp6QA",
    description: "“You call yourself a bird. I have been the wings.”",
    links: [],
  },
  {
    slug: "a-blink-of-an-eye",
    kind: "song",
    title: "A Blink of an Eye",
    status: "released",
    releaseDate: "2026-12-04T00:43:00-05:00",
    dateLabel: "Song \u00b7 December 4, 2026",
    youtubeId: "dZatsFoeEYk",
    description: "“The sun doesn’t argue with the shadow.”",
    links: [],
  },
  {
    slug: "whispers-in-the-wind",
    kind: "song",
    title: "Whispers in the Wind",
    status: "released",
    releaseDate: "2026-11-01T00:42:00-05:00",
    dateLabel: "Song \u00b7 November 1, 2026",
    youtubeId: "OhaHTF05Oec",
    description: "“I wanted sunshine. God said there must be rain.”",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/7iS1duxHoe27Gyj6M55Xm2" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/whispers-in-the-wind-single/6822328493" },
    ],
  },
  {
    slug: "bandit",
    kind: "song",
    title: "Bandit",
    status: "released",
    releaseDate: "2026-10-30T00:41:00-05:00",
    dateLabel: "Song \u00b7 October 30, 2026",
    youtubeId: "00EoVXx4Ptk",
    description: "“How am I not the bandit?”",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/52p3Nwby2FmrMolTADRUqN" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/bandit-single/6822269368" },
    ],
  },
  {
    slug: "two-cups-of-tea",
    kind: "song",
    title: "Two Cups of Tea",
    status: "upcoming",
    releaseDate: "2026-10-16T00:00:00-04:00",
    dateLabel: "New song · Friday, October 16, 2026",
    cover: "/images/releases/two-cups-of-tea.jpg",
    youtubeId: "dGp6rxeBXFo",
    description:
      "The first Fireflies in the Night song. Pre-save it now and it lands in your library the day it comes out.",
    links: [
      {
        label: "Pre-save on Spotify",
        href: "https://distrokid.com/hyperfollow/ahmadabrar/two-cups-of-tea",
      },
    ],
    afterRelease: {
      dateLabel: "New song · Out now · October 16, 2026",
      description: "The first Fireflies in the Night song. The official lyric video is out now.",
      // Approved Oct 16, 2026: link straight to the YouTube video, not the
      // DistroKid pre-save page — DistroKid was still showing Spotify as
      // "Available Soon" at last check, so that claim can't go out yet.
      youtubeId: "dGp6rxeBXFo",
      links: [
        {
          label: "Watch Full Music Video",
          href: "https://www.youtube.com/watch?v=dGp6rxeBXFo",
        },
        {
          label: "Listen now",
          href: "https://distrokid.com/hyperfollow/ahmadabrar/two-cups-of-tea",
        },
        { label: "Spotify", href: "https://open.spotify.com/album/0a5K8sUIKY91JpQcb62kZK" },
        { label: "Apple Music", href: "https://music.apple.com/us/album/two-cups-of-tea-single/6821772490" },
      ],
    },
  },
  {
    slug: "beauty-in-the-fade",
    kind: "song",
    title: "Beauty in the Fade",
    status: "upcoming",
    releaseDate: "2026-10-23T00:00:00-04:00",
    dateLabel: "New song · Friday, October 23, 2026",
    cover: "/images/releases/beauty-in-the-fade.jpg",
    youtubeId: "H7WcDWZDolM",
    links: [
      {
        label: "Pre-save on Spotify",
        href: "https://distrokid.com/hyperfollow/ahmadabrar/beauty-in-the-fade",
      },
    ],
    afterRelease: {
      dateLabel: "New song · Out now · October 23, 2026",
      links: [
        {
          label: "Listen now",
          href: "https://distrokid.com/hyperfollow/ahmadabrar/beauty-in-the-fade",
        },
        { label: "Spotify", href: "https://open.spotify.com/album/69yNy8dy5MjfcmS2ZOIxuj" },
        { label: "Apple Music", href: "https://music.apple.com/us/album/beauty-in-the-fade-single/6821780946" },
      ],
    },
  },
  {
    slug: "introduction",
    kind: "video",
    title: "I've Never Grabbed the Microphone",
    status: "released",
    dateLabel: "Introduction · October 12, 2026",
    youtubeId: "1g0i20Cd4RY",
    description:
      "Ahmad introduces Fireflies in the Night: the unofficial record, his father and the Last Poets, and why he's finally putting his voice out there.",
    links: [],
  },
  {
    slug: "dim-light-v2",
    kind: "song",
    title: "Dim Light",
    status: "released",
    dateLabel: "October 2026",
    youtubeId: "jupW8pI1jY4",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/569avH4OBzAPRS8O3jMjQu" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/dim-light-single/6817234305" },
    ],
  },
];

function resolve(r: Release, now: number): Release {
  const { afterRelease, ...base } = r;
  if (!r.releaseDate) return base;
  const out = now >= Date.parse(r.releaseDate);
  return out ? { ...base, ...afterRelease, status: "released" } : { ...base, status: "upcoming" };
}

// Newest-out dated release first, then upcoming (soonest first), then the
// undated entries in the order written above.
export function getReleases(now: number = Date.now()): Release[] {
  const resolved = allReleases.map((r) => resolve(r, now));
  const t = (r: Release) => Date.parse(r.releaseDate as string);
  const datedOut = resolved.filter((r) => r.releaseDate && r.status === "released").sort((a, b) => t(b) - t(a));
  const upcoming = resolved.filter((r) => r.releaseDate && r.status === "upcoming").sort((a, b) => t(a) - t(b));
  const undated = resolved.filter((r) => !r.releaseDate);
  return [...datedOut, ...upcoming, ...undated];
}

export function getSongs(now: number = Date.now()): Release[] {
  return getReleases(now).filter((r) => r.kind === "song");
}
