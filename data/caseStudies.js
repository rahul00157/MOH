/**
 * Case-study content, rendered by components/CaseStudy.js.
 *
 * Each entry:
 *   palette    CSS variables that override the base palette on that page
 *              (keys without the `--`, e.g. { ink: "#080810" })
 *   tint       colour of the fixed full-page tint layer
 *   watermark  (optional) path of the faded logo behind the hero; omit for none
 *   title, sub hero heading and subheading
 *   brief      [{ key, val }] label/value pairs next to the quote
 *   quote      pull quote beside the brief
 *   challenge  the challenge paragraph
 *   stats      [{ num, label }] big numbers
 *   result     the closing paragraph
 */
export const caseStudies = {
  bmw: {
    palette: { ink: "#080810" },
    tint: "rgba(0,50,120,0.06)",
    watermark: "/bmw.png",
    title: "BMW India.",
    sub: "One billion people saw what we made.",
    brief: [
      { key: "Brand",     val: "BMW India" },
      { key: "Platform",  val: "DV360 · Programmatic" },
      { key: "Duration",  val: "6 Months · 2023" },
      { key: "Objective", val: "Brand Awareness" },
    ],
    quote: "Luxury doesn't shout. It makes you look.",
    challenge:
      "BMW India is already a known name. The challenge wasn't awareness — it was precision. " +
      "Getting the ad in front of the right person, at the right moment, on the right screen. " +
      "Not everyone is a BMW buyer. But the ones who are — they needed to see this.",
    stats: [
      { num: "1.12B", label: "Impressions" },
      { num: "89%",   label: "Viewability" },
      { num: "$0.21", label: "Avg CPM" },
      { num: "6",     label: "Months" },
    ],
    result:
      "In 6 months — we delivered over a billion impressions. Not to everyone. " +
      "To exactly the right people. The ones who notice quality. The ones who remember. " +
      "The ones who eventually walk into a BMW showroom. " +
      "That's not reach. That's precision at scale.",
  },
  godrej: {
    palette: { ink: "#0a0f0a", ash: "#1a1f1a", smoke: "#252a25", fog: "#4a544a", haze: "#8a988a", pearl: "#d4d8d4" },
    tint: "rgba(0,80,40,0.08)",
    title: "Godrej Properties.",
    sub: "684 decision-makers walked in. 28% more qualified than before.",
    brief: [
      { key: "Brand", val: "Godrej Properties" },
      { key: "Platform", val: "Events + LinkedIn · Targeted Outreach" },
      { key: "Duration", val: "3 Months · 2024" },
      { key: "Objective", val: "Lead Quality · Decision-Maker Acquisition" },
    ],
    quote: "Real estate doesn’t sell itself. Trust does.",
    challenge:
      "Godrej Properties wasn’t struggling with brand recognition. Everyone knows Godrej. The challenge was different — reaching the right buyer. Not just anyone looking for a home. The serious ones. The decision-makers. LinkedIn was the answer. Not because it was obvious — because it was precise.",
    stats: [
      { num: "684", label: "Qualified Leads" },
      { num: "28%", label: "MQL Improvement" },
      { num: "$11.40", label: "Cost Per Lead" },
      { num: "3", label: "Months" },
    ],
    result:
      "In 3 months — 684 serious buyers raised their hand. 28% more qualified than any previous campaign. Not mass reach. Not random clicks. The right people. At the right time. That’s what LinkedIn does when you actually know how to use it.",
  },
  hira: {
    palette: { ink: "#0f0d08", ash: "#1f1c10", smoke: "#2a2614", fog: "#55501a", haze: "#998a44", pearl: "#d8d4c0" },
    tint: "rgba(120,80,0,0.08)",
    title: "Hira Sweets.",
    sub: "A local name. 12.5 lakh people noticed.",
    brief: [
      { key: "Brand", val: "Hira Sweets" },
      { key: "Platform", val: "Meta · Facebook · Instagram" },
      { key: "Duration", val: "6 Months" },
      { key: "Objective", val: "Local Brand Awareness · NCR" },
    ],
    quote: "Sometimes the smallest brands need the loudest voice.",
    challenge:
      "Hira Sweets wasn’t trying to compete with the world. Just NCR. But even locally — getting noticed is hard. Every sweet shop has a Facebook page. Every brand is boosting posts. The challenge was standing out in a local market that was already crowded. We didn’t boost posts. We built a strategy.",
    stats: [
      { num: "12.5L", label: "Impressions Delivered" },
      { num: "NCR", label: "Market Covered" },
      { num: "6", label: "Months" },
      { num: "Meta", label: "Platform" },
    ],
    result:
      "12.5 lakh impressions. Across the NCR market. For a local brand — that’s not a small number. That’s market presence. People saw Hira Sweets on their feed, in their stories, between their reels. And they remembered. That’s what local marketing is supposed to feel like.",
  },
  hm: {
    palette: { ink: "#0f0a0a", ash: "#1f1414", smoke: "#2a1a1a", fog: "#554444", haze: "#998888", pearl: "#d8d0d0" },
    tint: "rgba(120,0,20,0.08)",
    title: "H&M India.",
    sub: "48 lakh impressions. 1 in 4 people remembered the brand.",
    brief: [
      { key: "Brand", val: "H&M India" },
      { key: "Platform", val: "Meta · Facebook · Instagram" },
      { key: "Duration", val: "6 Months" },
      { key: "Objective", val: "Brand Awareness · Brand Recall" },
    ],
    quote: "Fashion moves fast. Attention moves faster.",
    challenge:
      "H&M is a global name. But in India — every fashion brand is fighting for the same feed. The same scroll. The same 3 seconds of attention. The challenge wasn’t just reach. It was recall. Anyone can get impressions. Making someone remember you — that’s the real game.",
    stats: [
      { num: "48L", label: "Impressions Delivered" },
      { num: "48%", label: "Impression Share" },
      { num: "25%", label: "Brand Recall Rate" },
      { num: "6", label: "Months" },
    ],
    result:
      "48 lakh impressions delivered. Almost half the impression share in a highly competitive space. And 1 in 4 people — when asked about the brand — remembered H&M. That’s not just reach. That’s memory. That’s what real brand building looks like.",
  },
};
