// SAMPLE CONTENT ONLY. Not real events. Replaced by Supabase data in Phase 3.
// Every item carries isSample so the UI labels it নমুনা / Sample.

export type Verification = "awaiting" | "verified" | "false" | "misleading";

export type SourceKind = "news" | "social" | "archive" | "interview" | "official" | "reverse";
export type Source = { kind: SourceKind; title_bn: string; title_en: string; url?: string };

// Sample source titles per kind. Real sources (with URLs) come from the admin in Phase 4.
const SAMPLE_SOURCE: Record<SourceKind, [string, string]> = {
  news: ["স্থানীয় সংবাদমাধ্যমের প্রতিবেদন", "Local newspaper report"],
  social: ["মূল ফেসবুক পোস্টের আর্কাইভ কপি", "Archived copy of the original Facebook post"],
  archive: ["ভিডিওটির মূল সংস্করণ (আর্কাইভ)", "Earlier version of the video (archive)"],
  interview: ["স্থানীয় প্রতিনিধির বক্তব্য", "Interview with a local representative"],
  official: ["স্থানীয় প্রশাসনের বিবৃতি", "Statement from local administration"],
  reverse: ["রিভার্স ইমেজ সার্চের ফলাফল", "Reverse image search result"],
};
const S = (...kinds: SourceKind[]): Source[] =>
  kinds.map((kind) => ({ kind, title_bn: SAMPLE_SOURCE[kind][0], title_en: SAMPLE_SOURCE[kind][1] }));

export type Incident = {
  slug: string;
  district: string; // district id from bd-map.json
  month: string; // YYYY-MM (district + month precision only)
  verification: Verification;
  title_bn: string;
  title_en: string;
  summary_bn: string;
  summary_en: string;
  sources: Source[];
  isSample: true;
};

const baseIncidents: Incident[] = [
  {
    slug: "sample-mymensingh-dialogue", district: "mymensingh", month: "2026-02", verification: "verified",
    title_bn: "গুজব ঠেকাতে একসঙ্গে বসলেন মসজিদ ও মন্দির কমিটি",
    title_en: "Interfaith dialogue answers a rumour",
    summary_bn: "একটি গুজব ছড়িয়ে পড়ার পর স্থানীয় মসজিদ ও মন্দির কমিটির নেতারা যৌথ বৈঠক করে প্রকৃত তথ্য জনসমক্ষে তুলে ধরেন।",
    summary_en: "After a rumour spread, local mosque and temple committees met and shared the facts together.",
    sources: S("news", "interview", "official"), isSample: true,
  },
  {
    slug: "sample-dhaka-fake-video", district: "dhaka", month: "2026-03", verification: "verified",
    title_bn: "পুরোনো ভিডিও ঘিরে উত্তেজনা, স্থানীয় নেতাদের উদ্যোগে পরিস্থিতি শান্ত",
    title_en: "Tension over a fake video, calmed by local leaders",
    summary_bn: "পুরোনো একটি ভিডিও নতুন দাবিসহ ছড়ানো হয়েছিল। সত্যতা যাচাইয়ের পর এলাকার নেতারা যৌথ বিবৃতি দিয়ে শান্তি বজায় রাখার আহ্বান জানান।",
    summary_en: "An old video was shared with a new claim. After verification, local leaders issued a joint statement.",
    sources: S("archive", "social", "news", "interview"), isSample: true,
  },
  {
    slug: "sample-rajshahi-edited-screenshot", district: "rajshahi", month: "2026-05", verification: "misleading",
    title_bn: "বিকৃত স্ক্রিনশট ছড়িয়ে বিভ্রান্তি সৃষ্টির চেষ্টা",
    title_en: "Edited screenshot used to divide",
    summary_bn: "একটি ফেসবুক পোস্টের স্ক্রিনশট সম্পাদনা করে ভিন্ন বক্তব্য জুড়ে দেওয়া হয়। মূল পোস্টের সঙ্গে মিলিয়ে তথ্যটি ভুয়া হিসেবে শনাক্ত করা হয়েছে।",
    summary_en: "A screenshot was altered to add words never posted. Checked against the original post.",
    sources: S("social", "archive"), isSample: true,
  },
  {
    slug: "sample-chattogram-old-photo", district: "chattogram", month: "2026-06", verification: "false",
    title_bn: "উপাসনালয়ে হামলার দাবি ভিত্তিহীন; ছবিটি পুরোনো ও অন্য দেশের",
    title_en: "Attack claim: the photo is old and from another country",
    summary_bn: "রিভার্স ইমেজ সার্চে নিশ্চিত হওয়া গেছে, ভাইরাল ছবিটি কয়েক বছর আগের এবং বাংলাদেশের বাইরের একটি ঘটনার।",
    summary_en: "Reverse image search shows the photo is years old and not from Bangladesh.",
    sources: S("reverse", "archive", "news"), isSample: true,
  },
  {
    slug: "sample-sylhet-online-threat", district: "sylhet", month: "2026-08", verification: "verified",
    title_bn: "অনলাইনে ধর্মীয় হুমকির ঘটনা প্রশাসনকে অবহিত করা হয়েছে",
    title_en: "Online threats reported to authorities",
    summary_bn: "একটি অনলাইন গ্রুপে ধর্মীয় পরিচয় লক্ষ্য করে হুমকিমূলক পোস্ট দেওয়া হয়েছিল। প্রমাণ সংরক্ষণ করে স্থানীয় প্রশাসনকে জানানো হয়েছে।",
    summary_en: "Threats targeting a religious identity were posted in a group. Evidence was archived and reported.",
    sources: S("social", "official"), isSample: true,
  },
  {
    slug: "sample-rangamati-vihara-post", district: "rangamati", month: "2026-09", verification: "verified",
    title_bn: "বৌদ্ধ বিহার নিয়ে উসকানিমূলক পোস্ট অপসারণ",
    title_en: "Inflammatory post about a vihara removed",
    summary_bn: "একটি বৌদ্ধ বিহার সম্পর্কে উসকানিমূলক পোস্টটি একাধিক রিপোর্টের পর সংশ্লিষ্ট প্ল্যাটফর্ম থেকে সরিয়ে নেওয়া হয়েছে।",
    summary_en: "An inflammatory post about a Buddhist vihara was removed by the platform after reports.",
    sources: S("social", "news"), isSample: true,
  },
  {
    slug: "sample-khulna-church-event", district: "khulna", month: "2026-10", verification: "awaiting",
    title_bn: "গির্জার অনুষ্ঠান ঘিরে বিভ্রান্তিকর প্রচার",
    title_en: "Misleading post about a church event",
    summary_bn: "একটি অনুষ্ঠানের ছবি ভুল ক্যাপশনসহ ছড়াচ্ছে। স্থানীয় সূত্রের মাধ্যমে তথ্যটি যাচাই করা হচ্ছে।",
    summary_en: "Photos of an event are circulating with a wrong description. Sources are being checked.",
    sources: S("social"), isSample: true,
  },
  {
    slug: "sample-rangpur-puja-rumour", district: "rangpur", month: "2026-11", verification: "awaiting",
    title_bn: "পূজামণ্ডপ ঘিরে ফেসবুকে অসমর্থিত গুজব",
    title_en: "Facebook rumour about a puja pavilion",
    summary_bn: "একটি পূজামণ্ডপ নিয়ে অসমর্থিত তথ্য ছড়ানো হচ্ছে। সংশ্লিষ্ট এলাকায় খোঁজ নিয়ে যাচাইয়ের কাজ চলছে।",
    summary_en: "An unconfirmed claim about a puja pavilion is spreading. Being checked with local sources.",
    sources: S("social"), isSample: true,
  },
  {
    slug: "sample-barishal-clipped-sermon", district: "barishal", month: "2026-12", verification: "awaiting",
    title_bn: "বক্তব্যের খণ্ডিত অংশ কেটে ভুল অর্থে প্রচার",
    title_en: "Sermon clip cut and shared out of context",
    summary_bn: "একটি দীর্ঘ আলোচনার সামান্য অংশ কেটে ভিন্ন অর্থে প্রচারের অভিযোগ উঠেছে। মূল ভিডিওটি সংগ্রহের চেষ্টা চলছে।",
    summary_en: "A short cut of a long sermon is reportedly being shared with the opposite meaning. Full video being traced.",
    sources: S("archive"), isSample: true,
  },
];

// Deterministic extra sample incidents to preview clustering, heat shading, deck pager & timeline bars.
// shortcut: remove once Supabase incidents replace fixtures in Phase 3.
const DEMO_DISTRICTS = [
  "dhaka", "gazipur", "narayanganj", "tangail", "mymensingh", "jamalpur", "netrokona", "kishoreganj",
  "chattogram", "cumilla", "coxs-bazar", "brahmanbaria", "noakhali", "feni", "rangamati", "bandarban",
  "rajshahi", "bogura", "pabna", "sirajganj", "naogaon", "chapainawabganj",
  "khulna", "jashore", "satkhira", "bagerhat", "kushtia", "jhenaidah",
  "sylhet", "moulvibazar", "habiganj", "sunamganj",
  "rangpur", "dinajpur", "kurigram", "gaibandha", "nilphamari", "lalmonirhat",
  "barishal", "patuakhali", "bhola", "pirojpur", "barguna",
];
const DEMO_MONTHS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
const DEMO_STATUS: Verification[] = ["verified", "verified", "false", "misleading", "awaiting", "verified", "false", "awaiting", "misleading"];
const DEMO_TEMPLATES: Array<{ t_bn: string; t_en: string; s_bn: string; s_en: string; srcs: SourceKind[] }> = [
  {
    t_bn: "পুরোনো ছবি নতুন দাবিসহ ছড়ানোর চেষ্টা",
    t_en: "Old photo recirculated with a new claim",
    s_bn: "নমুনা ঘটনা: রিভার্স ইমেজ সার্চে দেখা গেছে ছবিটি আগের একটি ঘটনার, সাম্প্রতিক নয়।",
    s_en: "Sample event: reverse image search shows the photo is from an earlier incident, not recent.",
    srcs: ["reverse", "archive", "news"],
  },
  {
    t_bn: "গুজব প্রতিরোধে স্থানীয় উদ্যোগ ও যৌথ বিবৃতি",
    t_en: "Local joint statement issued to counter a rumour",
    s_bn: "নমুনা ঘটনা: অসমর্থিত তথ্য ছড়ানোর পর এলাকার বিভিন্ন ধর্মের নেতারা একসাথে বসে প্রকৃত তথ্য জানান।",
    s_en: "Sample event: after an unconfirmed claim spread, local leaders met and clarified the facts.",
    srcs: ["news", "interview", "official"],
  },
  {
    t_bn: "সম্পাদিত স্ক্রিনশট ঘিরে সামাজিক মাধ্যমে বিভ্রান্তি",
    t_en: "Altered screenshot causes confusion online",
    s_bn: "নমুনা ঘটনা: একটি পোস্টের স্ক্রিনশট বিকৃত করে ভুল মন্তব্য জুড়ে দেওয়া হয়েছিল।",
    s_en: "Sample event: a screenshot was edited to add words that were never posted.",
    srcs: ["social", "archive"],
  },
  {
    t_bn: "খণ্ডিত ভিডিও ক্লিপ ভুল প্রসঙ্গে প্রচার",
    t_en: "Clipped video shared without full context",
    s_bn: "নমুনা ঘটনা: দীর্ঘ একটি আলোচনার কয়েক সেকেন্ড কেটে ভিন্ন অর্থে শেয়ার করা হচ্ছে।",
    s_en: "Sample event: a short clip from a longer talk is circulating out of context.",
    srcs: ["archive", "social"],
  },
  {
    t_bn: "উৎসবকেন্দ্রিক অসমর্থিত পোস্ট যাচাইয়ের অপেক্ষায়",
    t_en: "Unverified festival claim awaiting check",
    s_bn: "নমুনা ঘটনা: স্থানীয় প্রতিনিধির সাথে কথা বলে তথ্যটি যাচাই করা হচ্ছে।",
    s_en: "Sample event: currently being checked with local sources and archives.",
    srcs: ["social", "interview"],
  },
];

const generatedSampleIncidents: Incident[] = Array.from({ length: 91 }, (_, i) => {
  // Weight first 10 districts slightly heavier so stacked deck & heat ramp are clearly visible.
  const dIdx = i % 3 === 0 ? i % 10 : (i * 7 + 3) % DEMO_DISTRICTS.length;
  // Create natural peaks in Mar, Jun, Oct, Nov instead of a flat line.
  const monthPool = [0, 1, 2, 2, 2, 3, 4, 5, 5, 5, 6, 7, 8, 9, 9, 9, 10, 10, 11];
  const mIdx = monthPool[(i * 5 + 2) % monthPool.length];
  const tpl = DEMO_TEMPLATES[i % DEMO_TEMPLATES.length];
  const verification = DEMO_STATUS[(i * 3 + 1) % DEMO_STATUS.length];
  return {
    slug: `sample-demo-${String(i + 1).padStart(3, "0")}`,
    district: DEMO_DISTRICTS[dIdx],
    month: DEMO_MONTHS[mIdx],
    verification,
    title_bn: tpl.t_bn,
    title_en: tpl.t_en,
    summary_bn: tpl.s_bn,
    summary_en: tpl.s_en,
    sources: S(...tpl.srcs),
    isSample: true,
  };
});

export const incidents: Incident[] = [...baseIncidents, ...generatedSampleIncidents];

// ---- Harmony Stories (positive counter-narrative pinned on the same district map) ----
export type HarmonyStory = {
  slug: string;
  district: string;
  month: string;
  title_bn: string;
  title_en: string;
  summary_bn: string;
  summary_en: string;
  kind_bn: string;
  kind_en: string;
  isSample: true;
};

export const harmonyStories: HarmonyStory[] = [
  {
    slug: "h-mymensingh-relief", district: "mymensingh", month: "2026-08",
    kind_bn: "যৌথ উদ্যোগ", kind_en: "Joint effort",
    title_bn: "বন্যার্তদের পাশে একযোগে মসজিদ ও মন্দির কমিটি",
    title_en: "Mosque and temple committees deliver flood relief together",
    summary_bn: "নমুনা গল্প: স্থানীয় তরুণ ও দুই ধর্মীয় কমিটির স্বেচ্ছাসেবীরা একসাথে খাবার ও বিশুদ্ধ পানি পৌঁছে দিয়েছেন।",
    summary_en: "Sample story: local youth and both religious committees delivered food and clean water together.",
    isSample: true,
  },
  {
    slug: "h-dhaka-campus-iftar", district: "dhaka", month: "2026-03",
    kind_bn: "উৎসব", kind_en: "Festival",
    title_bn: "ক্যাম্পাসে সব ধর্মের বন্ধুদের একসাথে ইফতার",
    title_en: "Friends of all faiths share iftar on campus",
    summary_bn: "নমুনা গল্প: বিশ্ববিদ্যালয়ের আবাসিক হলে মুসলিম, হিন্দু, বৌদ্ধ ও খ্রিস্টান শিক্ষার্থীরা এক টেবিলে বসে ইফতার করেন।",
    summary_en: "Sample story: Muslim, Hindu, Buddhist and Christian students gathered around one table to share iftar.",
    isSample: true,
  },
  {
    slug: "h-sylhet-dialogue", district: "sylhet", month: "2026-05",
    kind_bn: "সংলাপ", kind_en: "Dialogue",
    title_bn: "গুজব ঠেকাতে চা-আড্ডায় স্থানীয় প্রবীণ ও তরুণরা",
    title_en: "Elders and youth counter rumours over tea",
    summary_bn: "নমুনা গল্প: পাড়ার চায়ের দোকানে প্রতি মাসে উন্মুক্ত আড্ডায় ভুল তথ্য ও পারস্পরিক আস্থা নিয়ে আলোচনা হয়।",
    summary_en: "Sample story: a monthly neighbourhood tea circle discusses misinformation and mutual trust.",
    isSample: true,
  },
  {
    slug: "h-rangamati-festival", district: "rangamati", month: "2026-10",
    kind_bn: "সম্প্রীতি", kind_en: "Harmony",
    title_bn: "প্রবারণা ও পূজায় প্রতিবেশীদের যৌথ আলোকসজ্জা",
    title_en: "Neighbours celebrate Probarona and Puja lights together",
    summary_bn: "নমুনা গল্প: পাহাড়ি ও বাঙালি পরিবারগুলো মিলে ফানুস উড়িয়েছেন এবং মিষ্টি বিনিময় করেছেন।",
    summary_en: "Sample story: hill-tract and Bengali families lit lanterns and exchanged sweets side by side.",
    isSample: true,
  },
  {
    slug: "h-rajshahi-library", district: "rajshahi", month: "2026-06",
    kind_bn: "শিক্ষা", kind_en: "Learning",
    title_bn: "পাঠাগারে সব ধর্মের ইতিহাস নিয়ে তরুণদের পাঠচক্র",
    title_en: "Youth reading circle explores shared local history",
    summary_bn: "নমুনা গল্প: স্থানীয় গণগ্রন্থাগারে মাসে একবার ঐতিহাসিক সহাবস্থানের গল্প নিয়ে আলোচনা হয়।",
    summary_en: "Sample story: a monthly reading group at the local library revisits Bangladesh's shared history.",
    isSample: true,
  },
  {
    slug: "h-khulna-cleanup", district: "khulna", month: "2026-11",
    kind_bn: "স্বেচ্ছাসেবা", kind_en: "Volunteering",
    title_bn: "উপাসনালয়ের প্রাঙ্গণ পরিষ্কারে একদল কলেজ শিক্ষার্থী",
    title_en: "College students clean courtyards of every faith together",
    summary_bn: "নমুনা গল্প: সপ্তাহান্তে এলাকার মসজিদ, মন্দির, বিহার ও গির্জার সামনে যৌথ পরিচ্ছন্নতা অভিযান।",
    summary_en: "Sample story: weekend volunteer clean-up across mosque, temple, vihara and church grounds.",
    isSample: true,
  },
  {
    slug: "h-chattogram-christmas", district: "chattogram", month: "2026-12",
    kind_bn: "উৎসব", kind_en: "Festival",
    title_bn: "বড়দিনে প্রতিবেশীদের জন্য কেক ও শুভেচ্ছা বিনিময়",
    title_en: "Neighbours share cake and greetings on Christmas",
    summary_bn: "নমুনা গল্প: শহরের পুরোনো পাড়ায় গির্জার বাইরে স্থানীয় সব পরিবারের জন্য উন্মুক্ত শুভেচ্ছা আসর।",
    summary_en: "Sample story: an open neighbourhood gathering outside the church with homemade cake and warm wishes.",
    isSample: true,
  },
  {
    slug: "h-barishal-blood", district: "barishal", month: "2026-09",
    kind_bn: "মানবতা", kind_en: "Care",
    title_bn: "রক্তদান কর্মসূচিতে আন্তঃধর্মীয় তরুণ সংগঠন",
    title_en: "Interfaith youth group hosts community blood drive",
    summary_bn: "নমুনা গল্প: জরুরি প্রয়োজনে যেকোনো রোগীর পাশে দাঁড়াতে তরুণদের এই যৌথ উদ্যোগ।",
    summary_en: "Sample story: a joint youth drive helping any neighbour in urgent need.",
    isSample: true,
  },
];

export type Post = { slug: string; kind_bn: string; kind_en: string; title_bn: string; title_en: string; minutes: number };

export const posts: Post[] = [
  { slug: "verify-a-photo", kind_bn: "নির্দেশিকা", kind_en: "Guide", title_bn: "ছবির সত্যতা যাচাইয়ের পাঁচটি কার্যকর উপায়", title_en: "Five simple ways to check a photo", minutes: 4 },
  { slug: "spot-hate-speech", kind_bn: "প্রবন্ধ", kind_en: "Article", title_bn: "অনলাইনে বিদ্বেষমূলক বক্তব্য চিনবেন যেভাবে", title_en: "How to recognise hate speech online", minutes: 6 },
  { slug: "screenshots-lie", kind_bn: "নির্দেশিকা", kind_en: "Guide", title_bn: "স্ক্রিনশট দেখেই বিশ্বাস করবেন না—যাচাই করুন আগে", title_en: "Don't trust a screenshot on sight", minutes: 3 },
  { slug: "festivals-neighbours", kind_bn: "ব্লগ", kind_en: "Blog", title_bn: "ঈদ, পূজা, বুদ্ধপূর্ণিমা ও বড়দিন: উৎসবে প্রতিবেশীর পাশে", title_en: "Eid, Puja, Buddha Purnima, Christmas: neighbours at every festival", minutes: 5 },
  { slug: "leaders-stop-rumours", kind_bn: "নির্দেশিকা", kind_en: "Guide", title_bn: "গুজব প্রতিরোধে স্থানীয় নেতৃত্বের ভূমিকা", title_en: "What local leaders can do to stop a rumour", minutes: 5 },
];

// ---- Faith & Facts: sample debunks (NOT real). ----
export type DebunkVerdict = "false" | "misleading" | "context" | "true";
export type Platform = "facebook" | "youtube" | "tiktok" | "whatsapp";
export type Debunk = {
  slug: string;
  theme: import("./scripture").Theme;
  month: string;
  verdict: DebunkVerdict;
  platform: Platform;
  claim_bn: string;
  claim_en: string;
  finding_bn: string;
  finding_en: string;
  isSample: true;
};

export const debunks: Debunk[] = [
  { slug: "s-fire-photo", theme: "verify", month: "2026-06", verdict: "false", platform: "facebook",
    claim_bn: "ভাইরাল ছবিটি বাংলাদেশের উপাসনালয়ে অগ্নিসংযোগের", claim_en: "Viral photo shows a place of worship on fire",
    finding_bn: "ছবিটি ২০১৯ সালের এবং অন্য দেশের একটি ঘটনার।", finding_en: "The photo is from 2019, another country.", isSample: true },
  { slug: "s-puja-notice", theme: "respect", month: "2026-10", verdict: "false", platform: "whatsapp",
    claim_bn: "সরকারি বিজ্ঞপ্তিতে পূজা উদযাপনে নিষেধাজ্ঞা জারি", claim_en: "Government notice bans Puja celebrations",
    finding_bn: "বিজ্ঞপ্তিটি ভুয়া; কোনো সরকারি দপ্তর থেকে এটি প্রকাশ করা হয়নি।", finding_en: "The notice is fabricated; no official source has it.", isSample: true },
  { slug: "s-sermon-cut", theme: "speech", month: "2026-12", verdict: "context", platform: "youtube",
    claim_bn: "ভিডিওতে অন্য ধর্মের বিরুদ্ধে উসকানি দিচ্ছেন এক বক্তা", claim_en: "Speaker's video incites against another faith",
    finding_bn: "দীর্ঘ আলোচনার একটি খণ্ডিত অংশ কেটে ভিন্ন অর্থে প্রচার করা হয়েছে।", finding_en: "Cut from a long talk to reverse its meaning.", isSample: true },
  { slug: "s-edited-screenshot", theme: "speech", month: "2026-05", verdict: "false", platform: "facebook",
    claim_bn: "ভাইরাল স্ক্রিনশটে ধর্মীয় নেতার আপত্তিকর মন্তব্য", claim_en: "Screenshot shows a religious leader's offensive remark",
    finding_bn: "মূল পোস্টে এমন কোনো মন্তব্য ছিল না; স্ক্রিনশটটি সম্পাদিত।", finding_en: "The original post says nothing like it; edited.", isSample: true },
  { slug: "s-foreign-riot", theme: "verify", month: "2026-08", verdict: "misleading", platform: "tiktok",
    claim_bn: "ভাইরাল সংঘর্ষের ভিডিওটি বাংলাদেশের", claim_en: "Riot video is from Bangladesh",
    finding_bn: "ভিডিওটি অন্য দেশে ধারণ করা, ভুল স্থান উল্লেখ করে ছড়ানো হয়েছে।", finding_en: "Filmed abroad, shared with the wrong place.", isSample: true },
  { slug: "s-christmas-cancel", theme: "respect", month: "2026-12", verdict: "false", platform: "facebook",
    claim_bn: "এ বছর বড়দিনের সব অনুষ্ঠান বাতিল করা হয়েছে", claim_en: "All Christmas events cancelled this year",
    finding_bn: "সংশ্লিষ্ট গির্জা কর্তৃপক্ষ জানিয়েছে, নির্ধারিত সূচি মেনেই অনুষ্ঠান হবে।", finding_en: "Church officials say events go ahead as usual.", isSample: true },
  { slug: "s-joint-relief", theme: "neighbour", month: "2026-09", verdict: "true", platform: "facebook",
    claim_bn: "একযোগে ত্রাণ বিতরণ করেছে মসজিদ ও মন্দির কমিটি", claim_en: "Mosque and temple committees gave relief together",
    finding_bn: "তথ্যটি সত্য; ছবি ও স্থানীয় সূত্রের মাধ্যমে তা নিশ্চিত হওয়া গেছে।", finding_en: "True; confirmed by photos and local sources.", isSample: true },
  { slug: "s-vihara-old-photo", theme: "respect", month: "2026-07", verdict: "misleading", platform: "facebook",
    claim_bn: "বৌদ্ধ বিহারে সাম্প্রতিক হামলার ছবি ভাইরাল", claim_en: "Photo of a recent attack on a vihara",
    finding_bn: "পুরোনো একটি ঘটনার ছবি সাম্প্রতিক বলে ছড়ানো হয়েছে।", finding_en: "An old incident's photo shared as new.", isSample: true },
  { slug: "s-conversion-stats", theme: "verify", month: "2026-04", verdict: "false", platform: "whatsapp",
    claim_bn: "ধর্মান্তর নিয়ে আতঙ্কজনক পরিসংখ্যান ছড়ানো হচ্ছে", claim_en: "Alarming statistics about religious conversion",
    finding_bn: "প্রচারিত সংখ্যাগুলোর কোনো নির্ভরযোগ্য উৎস নেই এবং তা সরকারি জরিপের বিপরীত।", finding_en: "No source; contradicts survey data.", isSample: true },
  { slug: "s-eid-ban", theme: "respect", month: "2026-03", verdict: "context", platform: "facebook",
    claim_bn: "এক এলাকায় ঈদের জামাতে বাধা দেওয়া হয়েছে", claim_en: "Eid prayers blocked in an area",
    finding_bn: "কোনো বাধা দেওয়া হয়নি; প্রতিকূল আবহাওয়ার কারণে জামাতের স্থান পরিবর্তন করা হয়েছিল।", finding_en: "Venue moved due to weather, not blocked.", isSample: true },
];
