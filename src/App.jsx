import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SmoothScroll, Reveal, Arrow, easeOut } from "./motion";
import Kit, { useSlides } from "./Kit";
import { STORIES } from "../kit/stories.js";

const REPO = "https://github.com/dhruvpaleja/peakflo-story-kit";

const word = (w, i, cls = "") => (
  <motion.span key={i} className={`inline-block mr-[0.22em] ${cls}`} initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.15 + i * 0.07, ease: easeOut }}>{w}</motion.span>
);

const CYCLE = ["ninjavan", "cove", "glints", "myrobin", "inmobi", "peoples-trust-insurance-usa", "gt-bharathi"].map((id) => STORIES.find((s) => s.id === id));

function LiveDeck() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const i = setInterval(() => setN((x) => (x + 1) % CYCLE.length), 3600);
    return () => clearInterval(i);
  }, []);
  const story = CYCLE[n];
  const urls = useSlides(story);
  return (
    <div className="relative w-full max-w-[440px] mx-auto lg:mx-0 aspect-[4/5]">
      <AnimatePresence mode="popLayout">
        {urls.length > 0 && [2, 1, 0].map((k) => (
          <motion.img key={`${story.id}-${k}`} src={urls[k === 0 ? 0 : k === 1 ? 2 : 3]} alt={k === 0 ? `First slide for ${story.customer}` : ""}
            className="absolute inset-0 w-full h-full rounded-2xl border border-white shadow-[0_30px_60px_-30px_rgba(18,65,132,.55)]"
            style={{ zIndex: 3 - k }}
            initial={{ opacity: 0, x: 30, rotate: k * 4 + 2, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: k * 22, y: k * -14, rotate: k * 3.5, scale: 1 - k * 0.05, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -40, rotate: -6, filter: "blur(8px)" }}
            transition={{ duration: 0.9, delay: k * 0.05, ease: easeOut }} />
        ))}
      </AnimatePresence>
      <p className="absolute -bottom-9 left-0 mono text-[12px] text-slate" aria-live="polite">Drawn live in your browser · {story.customer}</p>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  return (
    <section ref={ref} className="relative overflow-hidden sky">
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(63,151,255,.35),transparent_65%)]" />
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute top-[55%] -left-40 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(233,30,99,.16),transparent_65%)]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 pt-14 md:pt-24 pb-24 md:pb-32 grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-14 lg:gap-10 items-center">
        <div>
          <motion.p className="mono text-[12px] uppercase text-pink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>For Peakflo's Marketing Intern role</motion.p>
          <h1 className="kin mt-5 text-navy text-[clamp(46px,7.6vw,112px)]">
            {"One customer story.".split(" ").map((w, i) => word(w, i))}
            <br className="hidden sm:block" />
            {"A week of posts.".split(" ").map((w, i) => word(w, i + 3, "text-pink"))}
          </h1>
          <motion.p className="mt-7 text-[18px] md:text-[20px] text-slate max-w-[50ch] leading-relaxed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .7, ease: easeOut }}>
            Your blog already has two dozen customer stories with real numbers in them. This kit turns any one of them into a carousel, a LinkedIn post, an Instagram caption, a newsletter blurb and a G2 review ask, in your colours, without changing a single figure.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .85, ease: easeOut }}>
            <a href="#kit" className="btn btn-p">Try it on a story <Arrow className="w-4 h-4" /></a>
            <a href="#me" className="btn btn-ghost">About me</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: .4, ease: easeOut }} className="px-4 sm:px-10 lg:px-0">
          <LiveDeck />
        </motion.div>
      </div>
    </section>
  );
}

const SHOTS = [
  ["p1", "peakflo.co"], ["p2", "Customer stories"], ["p3", "Ninja Van story"], ["p4", "Cove story"],
  ["p5", "Accounts receivable"], ["p6", "Glints story"], ["p7", "AI voice agents"],
];
function Marquee() {
  const row = [...SHOTS, ...SHOTS];
  return (
    <section className="border-y border-line bg-white py-10 overflow-hidden">
      <p className="max-w-[1320px] mx-auto px-5 md:px-8 mono text-[12px] uppercase text-gray">What I read first: your site and your stories</p>
      <div className="mt-6 flex w-max gap-5 marq">
        {row.map(([f, l], i) => (
          <figure key={i} className="w-[300px] md:w-[400px] shrink-0">
            <img src={`./img/${f}.jpg`} alt={i < SHOTS.length ? `Peakflo page: ${l}` : ""} loading="lazy" className="w-full aspect-[16/9] object-cover object-top rounded-xl border border-line" />
            <figcaption className="mt-2 text-[13px] text-gray">{l}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const RULES = [
  ["Only their numbers", "A test reads every draft and fails the build if a number shows up that isn't in the published story."],
  ["Quotes stay whole", "Long quotes are cut at the end of a sentence, never in the middle of one, so nobody is misquoted."],
  ["Lead with the biggest win", "The hook picks hours saved per month first, then days cut, so the strongest result is the first thing people see."],
  ["Each channel gets its own shape", "LinkedIn gets the link. Instagram gets none and points to the bio. The newsletter blurb stays under ninety words."],
  ["People are named the way they asked", "The person quoted is credited with the exact title printed in the story, and the G2 note greets them by first name."],
  ["A person still hits send", "Everything is a draft you can edit in place. The G2 link is left blank on purpose for whoever owns that relationship."],
];
function Rules() {
  return (
    <section className="bg-deep text-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-[#9cc9ff]">House rules</p>
          <h2 className="kin mt-4 text-[clamp(34px,5vw,66px)] max-w-[17ch]">Fast is fine. Wrong is not.</h2>
        </Reveal>
        <ol className="mt-12 border-t border-white/15">
          {RULES.map(([h, t], i) => (
            <Reveal key={h} delay={i * .04}>
              <li className="grid grid-cols-[48px_1fr] md:grid-cols-[80px_320px_1fr] gap-x-4 gap-y-1 py-6 border-b border-white/15">
                <span className="mono text-[13px] text-pink pt-1">0{i + 1}</span>
                <h3 className="text-[19px] font-bold tracking-[-0.02em]">{h}</h3>
                <p className="col-start-2 md:col-start-3 text-[16px] text-white/70 leading-relaxed">{t}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ROLE = [
  ["I make the videos and posts myself", "I edit short-form video and run paid ads on Google and Meta. My editing work is at yatrimedia.com."],
  ["I've sold to people since I was 15", "I started in sales at Go Shoonya at 15, and I've since sat through 20,000+ one-to-one consultations and 600+ hiring interviews. I know how a real customer talks."],
  ["I build the tools I need", "I've built for the web for five years. At Soul Yatri I built the Jyotish app, now used by 5,000 astrologers, and I'm studying for a B.Tech in AI at NMIMS."],
  ["Honest about the gap", "I haven't marketed finance software before. I read your customer stories end to end to make this, and I'd learn the rest from your team, one story at a time."],
];
function Role() {
  return (
    <section id="me" className="border-t border-line bg-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-pink">Why me</p>
          <h2 className="kin mt-4 text-[clamp(34px,5vw,66px)] max-w-[17ch] text-navy">I write it, cut it and ship it.</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLE.map(([h, t], i) => (
            <Reveal key={h} delay={i * .05} className="frame p-6 md:p-8">
              <h3 className="text-[20px] font-bold tracking-[-0.02em] text-navy">{h}</h3>
              <p className="mt-2 text-[16px] text-gray leading-relaxed">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="bg-pink text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -bottom-40 -left-20 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(18,65,132,.5),transparent_65%)]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <h2 className="kin text-[clamp(44px,7.4vw,104px)] max-w-[14ch]">Let me write your next story.</h2>
          <p className="mt-6 text-[18px] text-white/85 max-w-[56ch]">I'm Dhruv Paleja, 20, from Mumbai. I've applied for the Marketing Intern role through YC, I'm happy to work any hours, and I can join immediately.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:chindhru@gmail.com?subject=Peakflo%20Marketing%20Intern" className="btn bg-white text-pink">chindhru@gmail.com <Arrow className="w-4 h-4" /></a>
            <a href={REPO} className="btn border border-white/50">The code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <div className="bg-navy text-white text-[13px] text-center px-4 py-2.5 mono">Not Peakflo's website. A job sample by Dhruv Paleja for the Marketing Intern role.</div>
      <div className="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap"><span className="text-navy font-bold text-[17px]">Story kit</span> <span className="hidden sm:inline text-gray font-normal">for Peakflo</span></span>
          <nav className="flex items-center gap-5 text-[14px]">
            <a href="#kit" className="hidden sm:inline text-gray hover:text-navy">Try it</a>
            <a href="#me" className="btn btn-p !py-2 whitespace-nowrap">About me</a>
          </nav>
        </div>
      </div>
      <main>
        <Hero />
        <Marquee />
        <Kit />
        <Rules />
        <Role />
        <Final />
      </main>
      <footer className="max-w-[1320px] mx-auto px-5 md:px-8 py-8 mono text-[12px] text-gray">Made by Dhruv Paleja as a job sample. Not affiliated with Peakflo. Screens, customer stories, quotes and numbers are Peakflo's, from peakflo.co and blog.peakflo.co, used unchanged.</footer>
    </>
  );
}
