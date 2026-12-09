import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STORIES } from "../kit/stories.js";
import { kit, hookStat } from "../kit/build.js";
import { render } from "./slides.js";
import { Reveal, easeOut } from "./motion";

export function useSlides(story) {
  const [urls, setUrls] = useState([]);
  useEffect(() => {
    let live = true;
    const s = kit(story).slides;
    Promise.all(s.map((x, i) => render(x, i, s.length))).then((u) => live && setUrls(u));
    return () => { live = false; };
  }, [story]);
  return urls;
}

function Copy({ text, label = "Copy" }) {
  const [done, setDone] = useState(false);
  return (
    <button className="btn btn-ghost !py-1.5 !px-3 !text-[13px]" onClick={() => { navigator.clipboard?.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400); }}>
      {done ? "Copied" : label}
    </button>
  );
}

const TABS = [["linkedin", "LinkedIn post"], ["instagram", "Instagram caption"], ["newsletter", "Newsletter blurb"], ["g2", "G2 review ask"]];

export default function Kit() {
  const [id, setId] = useState("ninjavan");
  const story = STORIES.find((s) => s.id === id);
  const k = useMemo(() => kit(story), [story]);
  const urls = useSlides(story);
  const [tab, setTab] = useState("linkedin");
  const [edits, setEdits] = useState({});
  const key = `${id}:${tab}`;
  const base = tab === "newsletter" ? `Subject: ${k.newsletter.subject}\n\n${k.newsletter.body}` : k[tab];
  const text = edits[key] ?? base;
  const words = text.trim().split(/\s+/).length;

  return (
    <section id="kit" className="border-t border-line bg-mist">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-pink">Try it</p>
          <h2 className="kin mt-4 text-[clamp(34px,5vw,66px)] max-w-[18ch] text-navy">Pick a story. Get the week's posts.</h2>
          <p className="mt-5 text-[17px] text-gray max-w-[60ch]">These are 15 of the customer stories already published on your blog. Choose one and the kit lays out a five-slide carousel, a LinkedIn post, an Instagram caption, a newsletter blurb and a note asking the customer for a G2 review. Every number and quote is taken from the story as written.</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          <div className="frame p-2 h-fit lg:sticky lg:top-20">
            <label className="lg:hidden block p-2">
              <span className="mono text-[11px] uppercase text-gray">Story</span>
              <select value={id} onChange={(e) => setId(e.target.value)} className="mt-1 w-full border border-line rounded-lg px-3 py-2.5 text-[15px] bg-white">
                {STORIES.map((s) => <option key={s.id} value={s.id}>{s.customer}: {hookStat(s)?.value} {hookStat(s)?.label}</option>)}
              </select>
            </label>
            <ul className="hidden lg:block max-h-[640px] overflow-auto" data-lenis-prevent>
              {STORIES.map((s) => {
                const h = hookStat(s);
                const on = s.id === id;
                return (
                  <li key={s.id}>
                    <button onClick={() => setId(s.id)} className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${on ? "bg-navy text-white" : "hover:bg-sky"}`}>
                      <span className="block text-[15px] font-semibold">{s.customer}</span>
                      <span className={`block text-[13px] ${on ? "text-white/75" : "text-gray"}`}>{h?.value} {h?.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0">
            <div className="frame p-4 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <p className="mono text-[11px] uppercase text-gray">Carousel · 1080 × 1350</p>
                  <h3 className="mt-1 text-[19px] font-bold tracking-[-0.02em] text-navy">{story.customer}</h3>
                </div>
                <a href={story.url} target="_blank" rel="noreferrer" className="text-[14px] text-navy underline underline-offset-4 decoration-line hover:decoration-navy">Source story on your blog</a>
              </div>
              <div className="mt-4 flex gap-3 overflow-x-auto snap pb-2" data-lenis-prevent>
                {(urls.length ? urls : Array(5).fill(null)).map((u, i) => (
                  <div key={i} className="shrink-0 w-[70%] sm:w-[44%] md:w-[30%] xl:w-[23%]">
                    <AnimatePresence mode="wait">
                      {u ? (
                        <motion.img key={`${id}${i}`} src={u} alt={`Slide ${i + 1} for ${story.customer}`} className="w-full aspect-[4/5] rounded-xl border border-line bg-sky"
                          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: .6, delay: i * .06, ease: easeOut }} />
                      ) : <div className="w-full aspect-[4/5] rounded-xl bg-sky" />}
                    </AnimatePresence>
                    {u && <a href={u} download={`peakflo-${id}-slide-${i + 1}.png`} className="mt-2 inline-block text-[13px] text-gray hover:text-navy">Save slide {i + 1}</a>}
                  </div>
                ))}
              </div>
            </div>

            <div className="frame mt-4 p-4 md:p-6">
              <div className="flex gap-1 overflow-x-auto -mx-1 px-1" role="tablist">
                {TABS.map(([t, l]) => (
                  <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                    className={`shrink-0 px-3 py-2 text-[14px] font-semibold border-b-2 transition-colors ${tab === t ? "border-pink text-navy" : "border-transparent text-gray hover:text-navy"}`}>{l}</button>
                ))}
              </div>
              <textarea value={text} onChange={(e) => setEdits({ ...edits, [key]: e.target.value })} rows={14} spellCheck
                className="mt-4 w-full border border-line rounded-lg p-4 text-[15px] leading-relaxed font-sans bg-white focus:outline-none focus:border-blue resize-y" />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-gray">{words} words · {text.length} characters{edits[key] != null && <> · <button className="underline" onClick={() => { const e = { ...edits }; delete e[key]; setEdits(e); }}>reset</button></>}</p>
                <Copy text={text} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
