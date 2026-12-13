/**
 * Case-study content, rendered by components/CaseStudy.js.
 *
 * Each entry:
 *   palette    CSS variables that override the base palette on that page
 *              (keys without the `--`, e.g. { ink: "#080810" })
 *   tint       colour of the fixed full-page tint layer
 *   watermark  path of the faded logo behind the hero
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
};
