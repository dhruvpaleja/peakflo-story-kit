// Turns one published Peakflo customer story into a week of first drafts:
// a 5-slide carousel, a LinkedIn post, an Instagram caption, a newsletter
// blurb and a G2 review ask. Every number comes from the story itself.

const num = (v) => parseFloat(String(v).replace(/[^\d.]/g, "")) * (/k/i.test(v) ? 1000 : /m/i.test(v) ? 1e6 : 1);

// The stat that leads: monthly hours saved first, then days cut, then the first one listed.
export function hookStat(s) {
  const by = (re) => s.stats.filter((x) => re.test(x.label)).sort((a, b) => num(b.value) - num(a.value))[0];
  return by(/hours?.*(per month|monthly|every month)/i) || by(/man-?hours|hours/i) || by(/days/i) || s.stats[0] || null;
}

const sentences = (t) => t.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];

// Shorten a quote at sentence boundaries, never mid-sentence.
export function trimQuote(q, max = 200) {
  const out = [];
  for (const s of sentences(q)) {
    if (out.length && (out.join(" ") + " " + s).length > max) break;
    out.push(s);
  }
  return out.join(" ");
}

export const first = (name) => name.split(/\s+/)[0];
export const shortUrl = (u) => u.replace(/^https?:\/\//, "");
const tags = (s) => (s.solution === "Accounts Payable" ? ["#AccountsPayable", "#APAutomation"] : s.solution === "Accounts Receivable" ? ["#AccountsReceivable", "#Collections"] : ["#AccountsPayable", "#AccountsReceivable"]);
const statLine = (x) => `${x.value} ${x.label}`;

export function slides(s) {
  const h = hookStat(s);
  return [
    { kind: "hook", kicker: s.customer, big: h?.value || "", line: h?.label || s.head },
    { kind: "head", kicker: "The story", text: s.head },
    { kind: "stats", kicker: "The numbers", items: s.stats.slice(0, 4) },
    { kind: "quote", kicker: "In their words", text: trimQuote(s.quote, 190), who: s.who, role: s.role },
    { kind: "cta", kicker: "Read the full story", text: `How ${s.customer} did it, step by step.`, url: shortUrl(s.url) },
  ];
}

export function linkedin(s) {
  const h = hookStat(s);
  const rest = s.stats.filter((x) => x !== h);
  return [
    h ? `${statLine(h)}.` : s.head,
    `That's ${s.customer}, on Peakflo.`,
    "",
    ...(rest.length ? [...rest.map((x) => `→ ${statLine(x)}`), ""] : []),
    `"${trimQuote(s.quote, 170)}"`,
    `${s.who}, ${s.role}`,
    "",
    `The full story: ${s.url}`,
    "",
    [...tags(s), "#FinanceAutomation"].join(" "),
  ].join("\n");
}

export function instagram(s) {
  const h = hookStat(s);
  return [
    h ? `${statLine(h)} 👇` : s.head,
    "",
    `${s.customer} put ${s.solution === "AP & AR" ? "AP and AR" : s.solution.toLowerCase()} on autopilot with Peakflo.`,
    ...s.stats.filter((x) => x !== h).map((x) => `✅ ${statLine(x)}`),
    "",
    `"${trimQuote(s.quote, 140)}" — ${s.who}`,
    "",
    "Full story at the link in bio.",
    [...tags(s), "#Peakflo", "#FinanceOps"].join(" "),
  ].join("\n");
}

export function newsletter(s) {
  const h = hookStat(s);
  const subject = s.head.length <= 72 ? s.head : `${s.customer}: ${h ? statLine(h) : "a Peakflo story"}`;
  const body = [
    `${s.head}.`,
    `"${trimQuote(s.quote, 160)}" — ${s.who}, ${s.role}.`,
    `Read the story → ${s.url}`,
  ].join("\n\n");
  return { subject, body };
}

export function g2Ask(s) {
  const h = hookStat(s);
  return [
    `Hi ${first(s.who)},`,
    "",
    `Thank you again for sharing ${s.customer}'s story with us${h ? `: ${statLine(h)} is a result we're proud to have been part of` : ""}.`,
    "",
    "Would you be open to writing a short review on G2? A few lines in your own words is plenty, and it helps other finance teams decide. It takes about five minutes:",
    "[G2 review link]",
    "",
    "Thank you,",
    "[Your name], Peakflo",
  ].join("\n");
}

export function kit(s) {
  return { slides: slides(s), linkedin: linkedin(s), instagram: instagram(s), newsletter: newsletter(s), g2: g2Ask(s) };
}

// Every number a draft uses has to exist in the published story.
export function numbersIn(text) {
  return (text.match(/\d[\d,.]*\d|\d/g) || []).map((n) => n.replace(/,/g, ""));
}
export function sourceNumbers(s) {
  return new Set(numbersIn([s.head, s.quote, s.role, s.url, ...s.stats.flatMap((x) => [x.value, x.label])].join(" ")));
}
