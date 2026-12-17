export const SITE = {
  name: "Fauxnaire",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fauxnaire-website.vercel.app",
  tagline: "FAKE FORTUNES. FALLEN BILLIONAIRES. BILLION-DOLLAR LIES.",
  subline: "New documentary every week.",
  description:
    "Fauxnaire is the case-file home of business crime — investigative documentaries and case updates covering corporate fraud, fallen billionaires, crypto collapses, and major court verdicts.",
  email: "fauxnaireofficial@gmail.com",
  youtube: {
    channelUrl: "https://www.youtube.com/@Fauxnaire",
    subscribeUrl: "https://www.youtube.com/@Fauxnaire?sub_confirmation=1",
    channelId: "UC1vmwOR_lTVJ9SfyNvLsYUA",
    uploadsPlaylistId: "UU1vmwOR_lTVJ9SfyNvLsYUA",
    rssUrl:
      "https://www.youtube.com/feeds/videos.xml?channel_id=UC1vmwOR_lTVJ9SfyNvLsYUA",
    trailerId: "V32iasIm9Bs",
  },
  social: {
    youtube: "https://www.youtube.com/@Fauxnaire",
    instagram: "https://www.instagram.com/fauxnaire",
    facebook: "https://www.facebook.com/fauxnaire/",
    threads: "https://www.threads.com/@fauxnaire",
    x: "https://x.com/Fauxnaire",
    reddit: "https://www.reddit.com/r/Fauxnaire",
  },
  socialList: [
    { name: "YouTube", handle: "youtube.com/@Fauxnaire", url: "https://www.youtube.com/@Fauxnaire" },
    { name: "Instagram", handle: "@fauxnaire", url: "https://www.instagram.com/fauxnaire" },
    { name: "Facebook", handle: "facebook.com/fauxnaire", url: "https://www.facebook.com/fauxnaire/" },
    { name: "Threads", handle: "@fauxnaire", url: "https://www.threads.com/@fauxnaire" },
    { name: "X", handle: "@Fauxnaire", url: "https://x.com/Fauxnaire" },
    { name: "Reddit", handle: "r/Fauxnaire", url: "https://www.reddit.com/r/Fauxnaire" },
  ],
  disclaimer:
    "Fauxnaire is an independent business-crime documentary channel. All case files and news updates are compiled from public court filings, regulatory actions, and verified journalism for informational and documentary purposes. Individuals who have been charged or indicted are presumed innocent unless and until proven guilty in a court of law.",
} as const;

export const SERIES_LIST = [
  {
    slug: "fake-fortunes",
    title: "Fake Fortunes",
    code: "SERIES 01",
    description:
      "Billion-dollar valuations built on fabricated metrics, phantom revenue, and investor hype.",
    accent: "Valuation Fraud",
  },
  {
    slug: "fallen-giants",
    title: "Fallen Giants",
    code: "SERIES 02",
    description:
      "How household-name empires and celebrated founders unraveled under federal scrutiny.",
    accent: "Corporate Collapse",
  },
  {
    slug: "crypto-graveyard",
    title: "Crypto Graveyard",
    code: "SERIES 03",
    description:
      "Exchanges, stablecoins, and digital asset empires that vanished along with billions in customer funds.",
    accent: "Digital Assets",
  },
  {
    slug: "bank-runs-and-collapses",
    title: "Bank Runs & Collapses",
    code: "SERIES 04",
    description:
      "Liquidity crises, hidden balance-sheet holes, and overnight institutional failures.",
    accent: "Financial Crisis",
  },
] as const;

export const NEWS_CATEGORIES = [
  "Fraud Charges",
  "Crypto Graveyard",
  "Bank Collapses",
  "Court Updates",
  "Case Updates",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
