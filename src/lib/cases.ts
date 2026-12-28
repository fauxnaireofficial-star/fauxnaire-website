import { SITE } from "./site";

export interface CaseChapter {
  time: string;
  title: string;
}

export interface CaseSource {
  label: string;
  url: string;
}

export interface CaseShort {
  title: string;
  videoId: string;
}

export interface CasePoll {
  question: string;
  optionA: string;
  optionB: string;
  initialA: number;
  initialB: number;
}

export interface CaseFile {
  slug: string;
  caseNumber: string;
  videoId: string;
  title: string;
  shortTitle: string;
  hook: string;
  amount: string;
  statusStamp: string;
  statusTone: "red" | "gold";
  seriesSlug: string;
  seriesName: string;
  publishedAt: string;
  thumbnail: string;
  summary: string;
  chapters: CaseChapter[];
  sources: CaseSource[];
  poll: CasePoll;
  statusNote?: string;
  discussUrl?: string;
  shorts?: CaseShort[];
  isFromRss?: boolean;
}

export const SEEDED_CASES: CaseFile[] = [
  {
    slug: "wework-47-billion-empty-desk",
    caseNumber: "CASE NO. 06",
    videoId: "_7SXkR3Rudg",
    title: "WeWork's $47 Billion Bet on an Empty Desk",
    shortTitle: "WeWork / Adam Neumann",
    hook: "SoftBank valued WeWork at $47 billion. The rent bill alone was about $47.2 billion. Then it filed for bankruptcy — and the founder tried to buy it back.",
    amount: "$47B → Bankruptcy",
    statusStamp: "BANKRUPT / NO CHARGES",
    statusTone: "gold",
    seriesSlug: "fallen-giants",
    seriesName: "Fallen Giants",
    publishedAt: "2026-12-25T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/_7SXkR3Rudg/hqdefault.jpg",
    summary:
      "In January 2019, SoftBank valued WeWork at $47 billion. In November 2023, WeWork filed for bankruptcy. Members committed for just over 15 months, while WeWork's leases averaged about 15 years, with about $47.2 billion in future lease commitments as of 30 June 2019. The IPO filing exposed a $1.93 billion loss, the $5.9 million 'We' trademark deal, and 47 days from filing to withdrawal. The headline $1.7 billion exit package was a proposed package that included a $500 million loan, renegotiated down to a $578.4 million share sale. Old shareholders were wiped out in bankruptcy.",
    statusNote:
      "Status (25 December 2026): The SEC closed its WeWork investigation without recommending enforcement against the company, and we could find no criminal charge against Adam Neumann in the WeWork matter. WeWork emerged from bankruptcy in June 2024; old shareholders' shares were canceled.",
    discussUrl: "https://www.reddit.com/r/Fauxnaire/comments/1qv8g6t/case_file_06_wework_the_47_billion_bet_on_an_empty/",
    chapters: [
      { time: "00:00", title: "The other $47 billion" },
      { time: "01:14", title: "The empty desk" },
      { time: "02:45", title: "What SoftBank paid for" },
      { time: "04:55", title: "The price of \"We\"" },
      { time: "07:01", title: "Who got paid?" },
      { time: "09:06", title: "What survived" },
      { time: "11:01", title: "The freedom was the product" },
    ],
    sources: [
      {
        label: "The We Company Form S-1, filed 14 August 2019 (U.S. SEC EDGAR)",
        url: "https://www.sec.gov/Archives/edgar/data/1533523/000119312519220499/d781982ds1.htm",
      },
    ],
    poll: {
      question: "SHOULD ADAM NEUMANN HAVE FACED CRIMINAL CHARGES, OR WAS THIS JUST A BUSINESS FAILURE?",
      optionA: "Criminal charges",
      optionB: "Just a business failure",
      initialA: 50,
      initialB: 50,
    },
  },
  {
    slug: "travis-kelce-swiftarc-backward-hat",
    caseNumber: "CASE NO. 05",
    videoId: "VTlLmmU09G8",
    title: "Why the SEC Disputes Backward Hat's $246M Asset Claim",
    shortTitle: "Travis Kelce / Backward Hat",
    hook: "Travis Kelce was named in court as a victim of the Swiftarc Ponzi scheme. Then a separate alleged $560 million case exploded.",
    amount: "$246M → $1.00",
    statusStamp: "CONVICTED / ALLEGED",
    statusTone: "red",
    seriesSlug: "fake-fortunes",
    seriesName: "Fake Fortunes",
    publishedAt: "2026-12-21T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/VTlLmmU09G8/hqdefault.jpg",
    summary:
      "Travis Kelce was named in court as a victim of the Swiftarc Ponzi scheme. Then a separate alleged $560 million case exploded. Two completely separate cases, one shared lesson: smooth returns and famous names are not proof of anything. Case one is proven: Siddharth Jawahar pleaded guilty in January 2026 and was sentenced in September 2026 to 11 years. Kelce's loss amount is undisclosed. Case two is alleged only: Williams and Johnson have been charged, not convicted, and are presumed innocent. Droplight is a relief defendant only; the SEC does not accuse Droplight of fraud. There is no link between Kelce and case two.",
    statusNote:
      "Status (21 December 2026): Case one is proven — Siddharth Jawahar pleaded guilty in January 2026 and was sentenced in September 2026 to 11 years; Travis Kelce was named in court as a Swiftarc victim and his loss amount is undisclosed. Case two is alleged only — the SEC alleges Backward Hat raised about $560 million; Williams and Johnson have been charged, not convicted, and are presumed innocent. Droplight is a relief defendant only; the SEC does not accuse Droplight of fraud. There is no link between Kelce and case two.",
    discussUrl: "https://www.reddit.com/r/Fauxnaire/comments/1yq8n90/case_05_travis_kelce_was_a_ponzi_victim_proven_a/",
    chapters: [
      { time: "00:00", title: "Two Cases, One Big Question" },
      { time: "01:30", title: "What Is a Ponzi Scheme, Really?" },
      { time: "03:04", title: "Case One: Travis Kelce and Swiftarc" },
      { time: "05:30", title: "Next-Topic Vote" },
      { time: "06:09", title: "Case Two: The Alleged Backward Hat Scheme" },
      { time: "10:36", title: "The Red Flags Checklist" },
      { time: "12:20", title: "Two Cases, One Lesson" },
    ],
    sources: [
      {
        label: "DOJ E.D. Mo. — Siddharth Jawahar sentenced to 11 years, $31.35M restitution",
        url: "https://www.justice.gov/usao-edmo/pr/illegal-immigrant-sentenced-11-years-prison-multimillion-dollar-ponzi-scheme",
      },
      {
        label: "DOJ E.D. Mo. — Jawahar indictment, 21 Dec 2023",
        url: "https://www.justice.gov/usao-edmo/pr/ponzi-scheme-cost-investors-missouri-elsewhere-millions-indictment-says",
      },
      {
        label: "Texas State Securities Board — Swiftarc revocation / cease-and-desist, 7 June 2022",
        url: "https://www.ssb.texas.gov/news-publications/investment-overvalued-and-smoke-securities-commissioner-revokes-investment",
      },
      {
        label: "SEC press release 2026-116 — Backward Hat, approx. $560M alleged, emergency relief",
        url: "https://www.sec.gov/newsroom/press-releases/2026-116-sec-charges-indianapolis-based-backward-hat-capital-its-co-founders-560-million-dollar-offering",
      },
      {
        label: "SEC Litigation Release LR-26694 (23 Nov 2026) — S.D. Ind. No. 26-cv-2482",
        url: "https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26694",
      },
      {
        label: "SEC complaint (S.D. Ind.)",
        url: "https://www.sec.gov/files/litigation/complaints/2026/comp-pr2026-116.pdf",
      },
      {
        label: "CFTC press release 9328-26 — more than $550M alleged, asset freeze, temporary receiver Kevin B. Duff",
        url: "https://www.cftc.gov/PressRoom/PressReleases/9328-26",
      },
      {
        label: "CFTC complaint, S.D. Ind. No. 1:26-cv-02477",
        url: "https://www.cftc.gov/media/14966/ENF_BackwardHatCapitalFundComplaint111726/download",
      },
      {
        label: "DOJ S.D.N.Y. — Williams and Johnson charged, $600M alleged, complaint unsealed 18 Nov 2026",
        url: "https://www.justice.gov/usao-sdny/pr/two-individuals-charged-600-million-ponzi-scheme",
      },
    ],
    poll: {
      question: "NEXT CASE: CAASTLE'S ALLEGED $1.4B FAKE-AUDIT STORY OR THE WILDEST INSIDER-TRADING CASES?",
      optionA: "CaaStle — alleged $1.4B fake-audit story",
      optionB: "Insider trading — wildest cases",
      initialA: 50,
      initialB: 50,
    },
  },
  {
    slug: "sbf-8b-vanished-supreme-court",
    caseNumber: "CASE NO. 04",
    videoId: "ccM4_vf-m9Q",
    title: "$8B Vanished. Now SBF Begs the Supreme Court",
    shortTitle: "Sam Bankman-Fried",
    hook: "He said \"FTX is fine. Assets are fine.\" Then a judge gave him 25 years.",
    amount: "$8B Vanished",
    statusStamp: "CONVICTED",
    statusTone: "red",
    seriesSlug: "crypto-graveyard",
    seriesName: "Crypto Graveyard",
    publishedAt: "2026-12-18T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/ccM4_vf-m9Q/hqdefault.jpg",
    summary:
      "He said \"FTX is fine. Assets are fine.\" Then a judge gave him 25 years. This case breaks down sentencing day — 28 March 2024 — exhibit by exhibit: the $65 billion credit line, the altered code, the false balance sheets, and the judge's Las Vegas line.",
    statusNote:
      "Status (18 December 2026): The Supreme Court has not yet acted on Bankman-Fried's petition; the United States asked the Court to deny review on 16 December 2026. No clemency has been granted.",
    discussUrl:
      "https://www.reddit.com/r/Fauxnaire/comments/1ynx8y2/case_04_sam_bankmanfried_yeah_just_pr_then_25/",
    chapters: [
      { time: "00:00", title: "The Hook" },
      { time: "00:18", title: "Sentencing Day" },
      { time: "00:57", title: "The Rise" },
      { time: "01:50", title: "The First Crack" },
      { time: "02:35", title: "The Evidence Count" },
      { time: "06:37", title: "The Arrest and \"Where Is the Money, Sam?\"" },
      { time: "07:30", title: "The Victims" },
      { time: "08:05", title: "The Defence" },
      { time: "08:55", title: "The Judge Answers" },
      { time: "09:35", title: "The Sentence" },
      { time: "10:20", title: "After Sentencing" },
      { time: "10:45", title: "Final Verdict + Next Case Vote" },
    ],
    sources: [
      {
        label: "Supreme Court of the United States — Docket 26-349 (Bankman-Fried v. United States)",
        url: "https://www.supremecourt.gov/docket/docketfiles/html/public/26-349.html",
      },
      {
        label: "DOJ SDNY — United States v. Samuel Bankman-Fried",
        url: "https://www.justice.gov/usao-sdny",
      },
      {
        label: "DOJ Office of the Pardon Attorney — Clemency Case Status P338490",
        url: "https://www.justice.gov/pardon/search-clemency-case-status?field_casefile_number=p338490",
      },
    ],
    shorts: [
      { title: "The Tweet They Deleted — \"FTX Is Fine\"", videoId: "dzJJoBc-Utc" },
      { title: "The $8 Billion Hole That Became $11 Billion", videoId: "WczplkwQM00" },
      { title: "\"Where Is the Money, Sam?\" — Then the Victims Spoke", videoId: "vJjbu0Dl_1I" },
    ],
    poll: {
      question: "WAS 25 YEARS FAIR OR TOO MUCH?",
      optionA: "Fair",
      optionB: "Too Much",
      initialA: 50,
      initialB: 50,
    },
  },
  {
    slug: "uncle-nearest-whiskey-scandal",
    caseNumber: "CASE NO. 03",
    videoId: "YQCMxBRg-tQ",
    title:
      "The Uncle Nearest Scandal: Fraud Charges Rock a $1.1 Billion Whiskey Empire",
    shortTitle: "Uncle Nearest",
    hook: "A $1.1 billion whiskey empire, federal fraud allegations, and a high-stakes legal battle over what really happened behind the barrels.",
    amount: "$1.1B Empire",
    statusStamp: "CHARGED / ALLEGED",
    statusTone: "red",
    seriesSlug: "fallen-giants",
    seriesName: "Fallen Giants",
    publishedAt: "2026-12-15T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/YQCMxBRg-tQ/hqdefault.jpg",
    summary:
      "Uncle Nearest became one of the fastest-growing spirits brands in America, reaching a reported $1.1 billion valuation. Now, federal fraud charges and lender disputes have thrust the company and its leadership into a high-profile courtroom fight. All accused parties deny wrongdoing and are presumed innocent unless proven guilty.",
    chapters: [
      { time: "00:00", title: "Cold Open: A $1.1 Billion Whiskey Empire Under Fire" },
      { time: "02:15", title: "The Rise of Uncle Nearest & Rapid Expansion" },
      { time: "05:40", title: "The Lending Disputes & Federal Allegations" },
      { time: "09:10", title: "What the Filings Allege vs. The Defense Response" },
      { time: "12:30", title: "What Happens Next in Court" },
    ],
    sources: [
      {
        label: "U.S. Department of Justice — Public Filings & Press Releases",
        url: "https://www.justice.gov",
      },
      {
        label: "U.S. Securities and Exchange Commission — Enforcement Actions",
        url: "https://www.sec.gov/litigation",
      },
      {
        label: "Reuters Business & Legal Coverage",
        url: "https://www.reuters.com/legal/",
      },
    ],
    poll: {
      question: "IN RAPID-GROWTH FOUNDER DISPUTES: OVEREXTENDED AMBITION OR DELIBERATE MISREPRESENTATION?",
      optionA: "Overextended Ambition",
      optionB: "Deliberate Scheme",
      initialA: 42,
      initialB: 58,
    },
  },
  {
    slug: "theranos-blood-test-never-worked",
    caseNumber: "CASE NO. 02",
    videoId: "MPNrwBPAmBo",
    title: "The Blood Test That Never Worked — The Theranos Story",
    shortTitle: "Theranos",
    hook: "A $9 billion Silicon Valley valuation built on a single drop of blood—and a machine that couldn't run the tests it promised.",
    amount: "$9B Valuation",
    statusStamp: "CONVICTED",
    statusTone: "red",
    seriesSlug: "fake-fortunes",
    seriesName: "Fake Fortunes",
    publishedAt: "2026-12-08T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/MPNrwBPAmBo/hqdefault.jpg",
    summary:
      "Elizabeth Holmes promised a revolution in healthcare: hundreds of diagnostic tests from a single finger-prick. Behind closed lab doors, Theranos relied on commercial analyzers while investors poured in hundreds of millions. Following federal trials, Holmes and former COO Ramesh 'Sunny' Balwani were convicted on investor fraud charges.",
    chapters: [
      { time: "00:00", title: "The Black Turtleneck & The $9B Promise" },
      { time: "03:05", title: "Inside the Lab: Edison vs. Commercial Machines" },
      { time: "06:45", title: "The Whistleblowers & The Wall Street Journal Investigation" },
      { time: "10:20", title: "Federal Indictment, Trial & Convictions" },
    ],
    sources: [
      {
        label: "DOJ — Elizabeth Holmes & Ramesh Balwani Case Archive",
        url: "https://www.justice.gov/usao-ndca/us-v-elizabeth-holmes-et-al",
      },
      {
        label: "SEC — Theranos Fraud Charges Complaint",
        url: "https://www.sec.gov/news/press-release/2018-41",
      },
      {
        label: "AP News — Theranos Trial & Sentencing Coverage",
        url: "https://apnews.com",
      },
    ],
    poll: {
      question: "WHO BEARS THE BIGGEST BLAME FOR THERANOS: THE FOUNDER OR THE BOARD THAT NEVER CHECKED?",
      optionA: "The Founder",
      optionB: "The Board & Investors",
      initialA: 71,
      initialB: 29,
    },
  },
  {
    slug: "ftx-8-billion-collapse",
    caseNumber: "CASE NO. 01",
    videoId: "yuAvZriixFA",
    title:
      "He Stole $8 Billion and Says He Did Nothing Wrong — The FTX Story",
    shortTitle: "FTX",
    hook: "The $32 billion crypto exchange that evaporated in days, leaving an $8 billion hole in customer deposits.",
    amount: "$8B Missing",
    statusStamp: "CONVICTED",
    statusTone: "red",
    seriesSlug: "crypto-graveyard",
    seriesName: "Crypto Graveyard",
    publishedAt: "2026-12-01T14:30:00Z",
    thumbnail: "https://i.ytimg.com/vi/yuAvZriixFA/hqdefault.jpg",
    summary:
      "Sam Bankman-Fried became the face of crypto regulation in Washington while customer deposits at FTX were quietly routed to sister trading firm Alameda Research. When a bank run hit in November 2022, FTX collapsed into bankruptcy. A federal jury later convicted Bankman-Fried on seven counts of fraud and conspiracy.",
    chapters: [
      { time: "00:00", title: "The $32 Billion Golden Boy of Crypto" },
      { time: "02:50", title: "Alameda Research & The Hidden Backdoor" },
      { time: "06:15", title: "The CoinDesk Leak & The 72-Hour Bank Run" },
      { time: "09:50", title: "Bankruptcy, Trial & 25-Year Sentence" },
    ],
    sources: [
      {
        label: "DOJ SDNY — United States v. Samuel Bankman-Fried",
        url: "https://www.justice.gov/usao-sdny",
      },
      {
        label: "SEC — Charges Against Samuel Bankman-Fried",
        url: "https://www.sec.gov/news/press-release/2022-219",
      },
      {
        label: "CFTC — FTX & Alameda Research Enforcement Action",
        url: "https://www.cftc.gov",
      },
    ],
    poll: {
      question: "FTX COLLAPSE: RECKLESS RISK MANAGEMENT OR CALCULATED FRAUD?",
      optionA: "Reckless Management",
      optionB: "Calculated Fraud",
      initialA: 14,
      initialB: 86,
    },
  },
];

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function isShortOrTrailer(videoId: string, title: string, link: string): boolean {
  if (videoId === SITE.youtube.trailerId) return true;
  if (link.includes("/shorts/")) return true;
  if (/#shorts?\b/i.test(title)) return true;
  return false;
}

function slugifyTitle(title: string, videoId: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 52);
  return base ? `${base}-${videoId.slice(0, 4).toLowerCase()}` : videoId;
}

const SOCIAL_HOST_RE = /(?:youtube\.com|youtu\.be|instagram\.com|facebook\.com|t\.co|twitter\.com|x\.com)/i;

function parseYouTubeDescription(title: string, rawDesc: string, videoId: string) {
  const decoded = decodeXmlEntities(rawDesc);
  const lines = decoded.split(/\r?\n/).map((l) => l.trim());
  const combinedText = `${title}\n${decoded}`;

  const chapters: CaseChapter[] = [];
  const sources: CaseSource[] = [];
  const summaryLines: string[] = [];
  let inSourcesSection = false;

  for (const line of lines) {
    if (!line) continue;

    if (/^(?:sources|references|citations)\s*:?\s*$/i.test(line)) {
      inSourcesSection = true;
      continue;
    }
    if (/^(?:chapters|timestamps)\s*:?\s*$/i.test(line)) {
      inSourcesSection = false;
      continue;
    }

    const chapterMatch = line.match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s*[-–—|:]?\s+(.+)$/);
    if (chapterMatch) {
      chapters.push({
        time: chapterMatch[1],
        title: chapterMatch[2].trim(),
      });
      continue;
    }

    const urlMatch = line.match(/(https?:\/\/[^\s)]+)/i);
    if (urlMatch) {
      const url = urlMatch[1].replace(/[.,;]+$/, "");
      if (inSourcesSection || !SOCIAL_HOST_RE.test(url)) {
        const label = line
          .replace(urlMatch[0], "")
          .replace(/^[-–—•*\s]+|[-–—:\s]+$/g, "")
          .trim();
        let fallbackLabel = url;
        try {
          fallbackLabel = new URL(url).hostname.replace(/^www\./, "");
        } catch {
          // keep url as label
        }
        sources.push({ label: label || fallbackLabel, url });
      }
      continue;
    }

    // Skip pure hashtag lines
    if (/^(?:#[\w-]+\s*)+$/.test(line)) continue;

    summaryLines.push(line);
  }

  if (sources.length === 0) {
    sources.push({
      label: "Watch on Fauxnaire YouTube Channel",
      url: `https://www.youtube.com/watch?v=${videoId}`,
    });
  }

  const caseMatch = combinedText.match(/\bcase\s*(?:no\.?|#)\s*(\d{1,3})(?![-\d])/i);
  const caseNumber = caseMatch
    ? `CASE NO. ${caseMatch[1].padStart(2, "0")}`
    : "NEW CASE";

  const amountMatch = combinedText.match(
    /\$\s*\d+(?:\.\d+)?\s*(?:billion|million|trillion|[bmt])\b/i
  );
  const amount = amountMatch
    ? amountMatch[0].replace(/\s+/g, " ").trim()
    : "INVESTIGATION";

  let seriesSlug = "fake-fortunes";
  let seriesName = "Fake Fortunes";
  if (/\b(?:crypto|bitcoin|token|blockchain|exchange|coin|web3)\b/i.test(combinedText)) {
    seriesSlug = "crypto-graveyard";
    seriesName = "Crypto Graveyard";
  } else if (/\b(?:bank|fdic|deposit|lender|insolvency)\b/i.test(combinedText)) {
    seriesSlug = "bank-runs-and-collapses";
    seriesName = "Bank Runs & Collapses";
  } else if (/\b(?:empire|founder|scandal|giant|whiskey|retail)\b/i.test(combinedText)) {
    seriesSlug = "fallen-giants";
    seriesName = "Fallen Giants";
  }

  let statusStamp = "NEW RELEASE";
  let statusTone: "red" | "gold" = "gold";
  if (/\b(?:convicted|sentenced|pleaded guilty)\b/i.test(combinedText)) {
    statusStamp = "CONVICTED";
    statusTone = "red";
  } else if (/\b(?:charged|indicted|alleged|sued|fraud charges)\b/i.test(combinedText)) {
    statusStamp = "CHARGED / ALLEGED";
    statusTone = "red";
  }

  const summary =
    summaryLines.join(" ").trim() ||
    "New investigative business-crime documentary from Fauxnaire.";
  const hook =
    (summaryLines[0] || summary).slice(0, 175);

  return {
    caseNumber,
    amount,
    seriesSlug,
    seriesName,
    statusStamp,
    statusTone,
    hook,
    summary,
    chapters,
    sources,
  };
}

export async function getCases(): Promise<CaseFile[]> {
  const seededByVideoId = new Map(SEEDED_CASES.map((c) => [c.videoId, c]));
  const rssCases: CaseFile[] = [];

  try {
    const res = await fetch(SITE.youtube.rssUrl, {
      next: { revalidate: 900 },
    });

    if (res.ok) {
      const xml = await res.text();
      const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
      let match: RegExpExecArray | null;

      while ((match = entryRegex.exec(xml)) !== null) {
        const entry = match[1];
        const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
        const rawTitle = entry.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
        const link =
          entry.match(/<link[^>]*href="([^"]+)"/)?.[1]?.trim() || "";
        const publishedAt =
          entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ||
          new Date().toISOString();
        const rawDesc =
          entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]?.trim() ||
          "";

        if (!videoId || !rawTitle) continue;
        const title = decodeXmlEntities(rawTitle);

        if (isShortOrTrailer(videoId, title, link)) continue;
        if (seededByVideoId.has(videoId)) continue;

        const parsed = parseYouTubeDescription(title, rawDesc, videoId);

        rssCases.push({
          slug: slugifyTitle(title, videoId),
          caseNumber: parsed.caseNumber,
          videoId,
          title,
          shortTitle: title.split("—")[0].trim().slice(0, 36),
          hook: parsed.hook,
          amount: parsed.amount,
          statusStamp: parsed.statusStamp,
          statusTone: parsed.statusTone,
          seriesSlug: parsed.seriesSlug,
          seriesName: parsed.seriesName,
          publishedAt,
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          summary: parsed.summary,
          chapters: parsed.chapters,
          sources: parsed.sources,
          poll: {
            question: "WAS THIS COLLAPSE PREVENTABLE BY REGULATORS?",
            optionA: "Yes — Missed Red Flags",
            optionB: "No — Hidden Inside Books",
            initialA: 64,
            initialB: 36,
          },
          isFromRss: true,
        });
      }
    }
  } catch {
    // Graceful fallback to seeded cases if YouTube RSS is unreachable
  }

  // Auto-assign case numbers to RSS discoveries that don't carry one,
  // continuing the sequence after the highest seeded case number.
  let nextCaseNumber =
    Math.max(
      0,
      ...SEEDED_CASES.map((c) => parseInt(c.caseNumber.replace(/\D/g, ""), 10) || 0)
    ) + 1;
  [...rssCases]
    .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
    .forEach((c) => {
      if (c.caseNumber === "NEW CASE") {
        c.caseNumber = `CASE NO. ${String(nextCaseNumber).padStart(2, "0")}`;
        nextCaseNumber += 1;
      }
    });

  // Merge RSS discoveries (if any new ones exist) with seeded cases, newest first
  const combined = [...rssCases, ...SEEDED_CASES];
  combined.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return combined;
}

export async function getCaseBySlug(slug: string): Promise<CaseFile | undefined> {
  const all = await getCases();
  return all.find((c) => c.slug === slug);
}
