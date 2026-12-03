import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarHeart, CalendarPlus, ChevronDown, Clock, Heart, MapPin, Navigation, Phone, Send } from "lucide-react";
import { INVITATION } from "./invitation";

const BG = {
  watercolor: "/bg/watercolor-frame.jpg",
  arch: "/bg/arch.jpg",
  petals: "/bg/petals-wall.jpg",
  wfTop: "/bg/wf-top.jpg",
  wfBottom: "/bg/wf-bottom.jpg",
  flowerA: "/bg/flower-a.png",
  flowerB: "/bg/flower-b.png",
};

const SCRIPT =
  "font-script bg-gradient-to-r from-[#24507F] via-[#4F86C0] to-[#8DB8E0] bg-clip-text text-transparent px-3 pb-2";
const NAMES = SCRIPT.replace("font-script", "font-names");
const GLASS =
  "bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_30px_80px_-30px_rgba(43,90,140,0.45)]";
const BUTTON =
  "inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#2B5A8C] to-[#5B96D2] text-white font-sans text-xs font-semibold uppercase tracking-[0.25em] shadow-[0_12px_30px_-10px_rgba(43,90,140,0.7)] hover:brightness-110 transition disabled:opacity-60";
const INPUT =
  "w-full rounded-2xl bg-white/70 border border-[#8DB8E0]/60 px-5 py-4 font-sans text-sm text-[#1F3A5F] placeholder:text-[#1F3A5F]/40 focus:outline-none focus:border-[#4F86C0] focus:bg-white transition";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.9 },
};

const { couple, date, events } = INVITATION;
const coupleNames = `${couple.first} & ${couple.second}`;

/* ---------- small pieces ---------- */

function Bloom({ src, className = "", delay = 0 }: { src: string; className?: string; delay?: number }) {
  return (
    <div className={`absolute pointer-events-none z-20 ${className}`} aria-hidden="true">
      <motion.img
        src={src}
        alt=""
        className="w-full h-auto drop-shadow-[0_10px_18px_rgba(43,90,140,0.3)]"
        animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay }}
      />
    </div>
  );
}

function FlowerStrip({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 ${position === "top" ? "top-0" : "bottom-0"} h-[190px] md:h-[250px] pointer-events-none mix-blend-multiply`}
      style={{
        backgroundImage: `url(${position === "top" ? BG.wfTop : BG.wfBottom})`,
        backgroundRepeat: "repeat-x",
        backgroundSize: "auto 100%",
        backgroundPosition: "center",
      }}
    />
  );
}

function ImageBackdrop({ src, veil = "" }: { src: string; veil?: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
      {veil && <div className={`absolute inset-0 ${veil}`} />}
    </div>
  );
}

function Diamond({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#4F86C0]/70" />
      <span className="w-2 h-2 rotate-45 bg-gradient-to-br from-[#EBCF8E] to-[#B8893A] shadow-sm" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#4F86C0]/70" />
    </div>
  );
}

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 w-full ${className}`}>
      <span className="h-px flex-1 max-w-[56px] bg-[#4F86C0]/50" />
      <span className="font-sans text-[10px] md:text-[11px] tracking-[0.32em] uppercase text-[#2B5A8C] font-semibold">
        {children}
      </span>
      <span className="h-px flex-1 max-w-[56px] bg-[#4F86C0]/50" />
    </div>
  );
}

function InnerBorder({ shape }: { shape: string }) {
  return <div className={`absolute inset-3 ${shape} border border-[#8DB8E0]/45 pointer-events-none`} />;
}

export function FloatingPetals() {
  const [petals, setPetals] = useState<Array<{
    id: number; x: number; size: number; rotation: number; duration: number; delay: number; drift: number; src: string;
  }>>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 768 ? 12 : 22;
    setPetals(Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 16 + 12,
      rotation: Math.random() * 360,
      duration: Math.random() * 10 + 18,
      delay: Math.random() * 18,
      drift: Math.random() * 20 - 10,
      src: i % 2 ? BG.flowerA : BG.flowerB,
    })));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-40" aria-hidden="true">
      {petals.map((p) => (
        <motion.img
          key={p.id}
          src={p.src}
          alt=""
          className="absolute object-contain opacity-80"
          style={{ width: p.size, height: p.size }}
          initial={{ x: `${p.x}vw`, y: "-10vh", rotate: p.rotation, opacity: 0 }}
          animate={{ y: "110vh", x: `${p.x + p.drift}vw`, rotate: p.rotation + 360, opacity: [0, 0.85, 0.75, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
        />
      ))}
    </div>
  );
}

function Countdown() {
  const target = new Date(date.countdownTarget).getTime();
  const [left, setLeft] = useState(Math.max(0, target - Date.now()));

  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);

  const stats = [
    { label: "Days", value: Math.floor(left / 86400000) },
    { label: "Hours", value: Math.floor((left % 86400000) / 3600000) },
    { label: "Mins", value: Math.floor((left % 3600000) / 60000) },
    { label: "Secs", value: Math.floor((left % 60000) / 1000) },
  ];

  return (
    <div className="mt-14 grid grid-cols-4 gap-2.5 md:gap-5 max-w-[360px] md:max-w-lg mx-auto">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.7 }}
          className="rounded-t-[999px] rounded-b-xl bg-white/80 border border-[#8DB8E0]/50 shadow-[0_14px_30px_-12px_rgba(43,90,140,0.35)] p-1.5"
        >
          <div className="rounded-t-[999px] rounded-b-lg border border-[#8DB8E0]/45 pt-6 pb-3 md:pt-8 md:pb-4 flex flex-col items-center">
            <span className="font-playfair text-[1.7rem] md:text-4xl text-[#1F3A5F] leading-none">
              {s.value.toString().padStart(2, "0")}
            </span>
            <span className="w-6 h-px bg-[#C9A45C] my-2.5" />
            <span className="font-sans text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#2B5A8C] font-semibold">
              {s.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

type Status = "idle" | "sending" | "success" | "error";

export interface InsideProps {
  guestName?: string;
  rsvpForm: { name: string; guests: string };
  setRsvpForm: React.Dispatch<React.SetStateAction<{ name: string; guests: string }>>;
  rsvpStatus: Status;
  setRsvpStatus: (s: Status) => void;
  onRsvpSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  wishForm: { name: string; message: string };
  setWishForm: React.Dispatch<React.SetStateAction<{ name: string; message: string }>>;
  wishStatus: Status;
  setWishStatus: (s: Status) => void;
  onWishSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`${coupleNames} Wedding`)}` +
  `&dates=${date.calendarDates}` +
  `&details=${encodeURIComponent(events.map((e) => `${e.label}: ${e.time} – ${e.venue}`).join("\n"))}` +
  `&location=${encodeURIComponent(`${events[0].venue}, ${events[0].city}`)}`;

export default function Inside(props: InsideProps) {
  const { guestName, rsvpForm, setRsvpForm, rsvpStatus, setRsvpStatus, onRsvpSubmit, wishForm, setWishForm, wishStatus, setWishStatus, onWishSubmit } = props;

  return (
    <div className="font-sans text-[#1F3A5F]">
      {/* ================= HERO ================= */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#EDF4FB] via-white to-[#EDF4FB] px-5 pt-36 pb-40">
        <FlowerStrip position="top" />
        <FlowerStrip position="bottom" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(141,184,224,0.35),transparent_65%)] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="relative w-full max-w-[340px] md:max-w-[400px]"
        >
          <div className={`relative rounded-t-[999px] rounded-b-[2rem] ${GLASS} px-7 pt-24 pb-10 text-center`}>
            <InnerBorder shape="rounded-t-[999px] rounded-b-[1.6rem]" />
            <span className="absolute left-5 top-[24%] bottom-[10%] w-px bg-gradient-to-b from-transparent via-[#C9A45C]/80 to-transparent" />
            <span className="absolute right-5 top-[18%] bottom-[14%] w-px bg-gradient-to-b from-transparent via-[#4F86C0] to-transparent" />

            {guestName ? (
              <>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#2B5A8C] font-semibold">We cordially invite</p>
                <p className={`${SCRIPT} text-[2rem] md:text-4xl leading-[1.3] mt-1 break-words`}>{guestName}</p>
                <p className="font-playfair italic text-[#1F3A5F] text-sm">to celebrate our special day with us</p>
              </>
            ) : (
              <>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#2B5A8C] font-semibold">We invite you to celebrate</p>
                <p className="font-playfair italic text-[#1F3A5F] mt-1">our wedding</p>
              </>
            )}

            <h1 className={`${NAMES} text-[3.4rem] md:text-7xl leading-[1.25] mt-5`}>{couple.first}</h1>
            <p className="font-names text-4xl text-[#C9A45C] leading-none">&</p>
            <h1 className={`${NAMES} text-[3.4rem] md:text-7xl leading-[1.25]`}>{couple.second}</h1>

            <Diamond className="mt-5" />
            <p className="mt-3 font-playfair text-[11px] tracking-[0.45em] uppercase text-[#4F86C0]">{date.month}</p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="flex-1 border-y border-[#4F86C0]/35 py-1.5 font-playfair text-[10px] tracking-[0.2em] uppercase">{date.weekday}</span>
              <span className="font-playfair text-[2.6rem] leading-none text-[#1F3A5F]">{date.day}</span>
              <span className="flex-1 border-y border-[#4F86C0]/35 py-1.5 font-playfair text-[10px] tracking-[0.2em] uppercase">{events[0].time}</span>
            </div>
            <p className="mt-1.5 font-playfair text-[10px] tracking-[0.35em] text-[#4F86C0]">{date.year}</p>

            <p className="mt-6 font-sans text-[10.5px] tracking-[0.22em] uppercase leading-relaxed">
              {events[0].venue}
              <br />
              {events[0].city}
            </p>
          </div>

          <Bloom src={BG.flowerA} className="w-20 -top-8 left-[calc(50%-2.5rem)]" />
          <Bloom src={BG.flowerB} className="w-10 -top-2 left-[calc(50%+1.8rem)]" delay={1} />
          <Bloom src={BG.flowerB} className="w-10 -top-1 left-[calc(50%-4.4rem)]" delay={2} />
          <Bloom src={BG.flowerA} className="w-16 -bottom-6 -left-5" delay={1.5} />
          <Bloom src={BG.flowerB} className="w-12 -bottom-4 -right-3" delay={3} />
        </motion.div>

        <a
          href="#countdown"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center px-5 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white text-[10px] tracking-[0.3em] uppercase text-[#2B5A8C]"
        >
          Scroll
          <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </section>

      {/* ================= COUNTDOWN ================= */}
      <section id="countdown" className="relative bg-white pt-24 pb-56 md:pb-72 overflow-hidden text-center px-4">
        <Bloom src={BG.flowerA} className="w-20 -top-4 -left-4" />
        <Bloom src={BG.flowerB} className="w-10 top-16 right-4" delay={2} />
        <motion.div {...reveal}>
          <h2 className={`${SCRIPT} text-6xl md:text-7xl leading-[1.15]`}>
            Forever Begins
            <br />
            In
          </h2>
          <Eyebrow className="mt-6">A Grace-Filled Occasion</Eyebrow>
        </motion.div>
        <Countdown />
        <FlowerStrip position="bottom" />
      </section>

      {/* ================= COUPLE ================= */}
      <section id="couple" className="relative py-24 px-5 overflow-hidden bg-gradient-to-b from-[#C5D8EC] via-[#E1EBF6] to-[#F2F7FC]">
        <img src={BG.petals} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div {...reveal}>
            <h2 className={`${SCRIPT} text-6xl md:text-7xl leading-[1.15]`}>The Happy Couple</h2>
            <p className="font-playfair italic text-lg text-[#1F3A5F]/90 mt-4 leading-relaxed">
              What began as a moment
              <br />
              became our forever
            </p>
            <Diamond className="mt-5" />
          </motion.div>

          <div className="mt-14 grid md:grid-cols-2 gap-10">
            {[
              { name: couple.first, parents: INVITATION.parents.first },
              { name: couple.second, parents: INVITATION.parents.second },
            ].map((person, i) => (
              <motion.div
                key={person.name}
                {...reveal}
                transition={{ duration: 0.9, delay: i * 0.15 }}
                className={`relative rounded-[2rem] ${GLASS} px-6 py-12 max-w-sm w-full mx-auto`}
              >
                <InnerBorder shape="rounded-[1.6rem]" />
                <div className="relative mx-auto w-36 h-44 rounded-[50%] p-1.5 border border-[#C9A45C]/70">
                  <div className="w-full h-full rounded-[50%] border-4 border-white bg-gradient-to-br from-[#DCE8F5] via-white to-[#EAF2FA] shadow-[inset_0_4px_16px_rgba(43,90,140,0.15)] flex items-center justify-center">
                    <span className={`${NAMES} text-7xl leading-none pt-3`}>{person.name[0]}</span>
                  </div>
                  <Bloom src={i ? BG.flowerB : BG.flowerA} className="w-14 -bottom-6 left-[calc(50%-1.75rem)]" delay={i} />
                </div>
                <h3 className="mt-10 font-playfair text-3xl tracking-[0.2em] uppercase text-[#1F3A5F]">{person.name}</h3>
                <Eyebrow className="mt-3">Beloved child of</Eyebrow>
                <p className="font-playfair italic text-[#1F3A5F]/90 mt-3 leading-relaxed">{person.parents}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DETAILS ================= */}
      <section id="details" className="relative py-24 px-5 overflow-hidden bg-[#E3EDF7]">
        <ImageBackdrop src={BG.petals} veil="bg-white/25" />
        <Bloom src={BG.flowerA} className="w-24 -top-4 -left-6" />
        <div className="relative z-10 max-w-md mx-auto text-center">
          <motion.div {...reveal}>
            <h2 className={`${SCRIPT} text-6xl md:text-7xl leading-[1.15]`}>The Details</h2>
            <Eyebrow className="mt-3">Church ceremony &amp; reception</Eyebrow>
          </motion.div>

          <motion.div {...reveal} className={`relative mt-12 rounded-t-[999px] rounded-b-[2rem] ${GLASS} px-6 pt-20 pb-10`}>
            <InnerBorder shape="rounded-t-[999px] rounded-b-[1.6rem]" />
            <Bloom src={BG.flowerB} className="w-16 -top-6 left-[calc(50%-2rem)]" />

            <CalendarHeart className="w-7 h-7 mx-auto text-[#2B5A8C]" strokeWidth={1.4} />
            <p className="mt-3 font-sans text-[11px] tracking-[0.35em] uppercase text-[#4F86C0] font-semibold">{date.weekday}</p>
            <p className="font-playfair text-5xl text-[#1F3A5F] mt-1">{date.day}</p>
            <p className="font-playfair text-sm tracking-[0.3em] uppercase text-[#2B5A8C] mt-1">{date.month} {date.year}</p>

            <h3 className={`${SCRIPT} text-4xl md:text-5xl mt-8`}>Wedding Timeline</h3>

            <div className="relative mt-6 text-left">
              <span className="absolute left-[18px] top-6 bottom-8 w-px bg-[#8DB8E0]" />
              {events.map((e) => (
                <div key={e.label} className="relative flex items-center gap-4 py-4">
                  <span className="relative z-10 w-9 h-9 shrink-0 rounded-full bg-white border border-[#8DB8E0] shadow-sm flex items-center justify-center">
                    <Clock className="w-4 h-4 text-[#2B5A8C]" strokeWidth={1.6} />
                  </span>
                  <div className="flex-1 flex items-center justify-between gap-3 border-b border-[#8DB8E0]/50 pb-3">
                    <div>
                      <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#1F3A5F] font-medium">{e.label}</p>
                      <p className="font-playfair italic text-xs text-[#1F3A5F]/70 mt-1">{e.venue}</p>
                    </div>
                    <p className="font-playfair text-lg text-[#1F3A5F] whitespace-nowrap">{e.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-10">
              {events.map((e) => (
                <div key={e.label}>
                  <MapPin className="w-6 h-6 mx-auto text-[#2B5A8C]" strokeWidth={1.4} />
                  <p className="mt-2 font-sans text-[10px] tracking-[0.3em] uppercase text-[#4F86C0] font-semibold">{e.label}</p>
                  <p className="font-playfair text-2xl text-[#1F3A5F] mt-1 leading-snug">{e.venue}</p>
                  {e.city && <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#2B5A8C] mt-1">{e.city}</p>}
                  <a href={e.googleMapsLink} target="_blank" rel="noreferrer" className={`${BUTTON} mt-5 px-8 py-3.5`}>
                    <Navigation className="w-4 h-4" />
                    Live Location
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= HEARTS ================= */}
      <section className="relative py-24 px-5 overflow-hidden bg-[#D9E6F3]">
        <ImageBackdrop src={BG.arch} veil="bg-[#D9E6F3]/20" />
        <Bloom src={BG.flowerA} className="w-20 top-10 right-4" />
        <motion.div {...reveal} className={`relative z-10 max-w-md mx-auto rounded-t-[999px] rounded-b-[2rem] ${GLASS} bg-white/70 px-7 pt-24 pb-12 text-center`}>
          <InnerBorder shape="rounded-t-[999px] rounded-b-[1.6rem]" />
          <Heart className="w-6 h-6 mx-auto text-[#4F86C0]" strokeWidth={1.4} />
          <h2 className={`${SCRIPT} text-6xl leading-[1.15] mt-4`}>
            Our Hearts
            <br />
            Are Full
          </h2>
          <p className="mt-8 font-playfair italic text-[15px] leading-[2] text-[#1F3A5F]/90">
            Our wedding day would not be complete without the people who have been part of our journey. Thank you for
            celebrating this beautiful beginning with us and for surrounding us with your love, prayers and blessings.
          </p>
          <p className="mt-6 font-playfair italic text-[15px] leading-[2] text-[#1F3A5F]/90">
            We cannot wait to share this day with you and create memories we will cherish for a lifetime.
          </p>
          <Diamond className="mt-8" />
          <p className="mt-6 font-sans text-[10px] tracking-[0.35em] uppercase text-[#2B5A8C]">With love always</p>
          <p className={`${NAMES} text-5xl leading-[1.2] mt-2`}>
            {couple.first} &amp;
            <br />
            {couple.second}
          </p>
          <Bloom src={BG.flowerB} className="w-14 -bottom-5 -left-4" delay={2} />
        </motion.div>
      </section>

      {/* ================= RSVP ================= */}
      <section id="rsvp" className="relative py-24 px-5 overflow-hidden bg-[#E6F0FA]">
        <ImageBackdrop src={BG.watercolor} veil="bg-white/35" />
        <Bloom src={BG.flowerA} className="w-24 -top-2 -right-4" />
        <div className="relative z-10 max-w-md mx-auto text-center">
          <motion.div {...reveal}>
            <Bloom src={BG.flowerB} className="relative !static w-12 mx-auto" />
            <p className={`${SCRIPT} text-5xl leading-[1.2] mt-2`}>Please</p>
            <h2 className="font-playfair text-6xl text-[#2B5A8C] flex items-center justify-center gap-3 -mt-2">
              {["R", "S", "V", "P"].map((l, i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-[#EBCF8E] to-[#B8893A]" />}
                  <span>{l}</span>
                </React.Fragment>
              ))}
            </h2>
            <p className="font-script text-3xl text-[#C9A45C] -mt-1">kindly respond</p>
            <Eyebrow className="mt-5">Your presence is our blessing</Eyebrow>
            <p className="mt-5 font-playfair italic text-[15px] leading-relaxed text-[#1F3A5F]/90">
              We would love for you to be there. Please let us know if you will be joining us on our special day.
            </p>
          </motion.div>

          {INVITATION.rsvpContacts.length > 0 && (
            <div className="mt-8 flex flex-col items-center gap-3">
              {INVITATION.rsvpContacts.map((line) => {
                const [who, num] = line.split(":").map((x) => x.trim());
                return (
                  <a key={line} href={`tel:${(num || "").replace(/\s/g, "")}`} className="inline-flex items-center gap-4 px-7 py-3 rounded-full bg-white/70 backdrop-blur border border-white shadow-sm">
                    <Phone className="w-4 h-4 text-[#2B5A8C]" />
                    <span className="font-sans text-xs tracking-[0.2em] uppercase font-semibold">{who}</span>
                    <span className="font-playfair">{num}</span>
                  </a>
                );
              })}
            </div>
          )}

          <motion.form {...reveal} onSubmit={onRsvpSubmit} className={`relative mt-10 rounded-[2rem] ${GLASS} p-6 md:p-8 text-left`}>
            <InnerBorder shape="rounded-[1.6rem]" />
            <div className="relative space-y-6">
              <label className="block">
                <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#2B5A8C] font-semibold">Guest name</span>
                <input
                  type="text"
                  required
                  placeholder="Eg: Namal Perera"
                  value={rsvpForm.name}
                  onChange={(e) => {
                    setRsvpStatus("idle");
                    setRsvpForm((p) => ({ ...p, name: e.target.value }));
                  }}
                  className={`${INPUT} mt-2`}
                />
              </label>

              <div>
                <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#2B5A8C] font-semibold">Will you attend?</span>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {[
                    { v: "1", t: "Yes, I will attend" },
                    { v: "0", t: "No, I cannot" },
                  ].map((o) => {
                    const active = (rsvpForm.guests === "0") === (o.v === "0");
                    return (
                      <button
                        key={o.v}
                        type="button"
                        onClick={() => {
                          setRsvpStatus("idle");
                          setRsvpForm((p) => ({ ...p, guests: o.v }));
                        }}
                        className={`rounded-2xl px-3 py-4 font-sans text-[13px] transition border ${
                          active
                            ? "bg-gradient-to-r from-[#2B5A8C] to-[#5B96D2] text-white border-transparent shadow-md"
                            : "bg-white/70 text-[#1F3A5F] border-[#8DB8E0]/60 hover:bg-white"
                        }`}
                      >
                        {o.t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {(rsvpStatus === "success" || rsvpStatus === "error") && (
                <p className={`text-center text-xs font-semibold tracking-wider uppercase ${rsvpStatus === "success" ? "text-emerald-600" : "text-red-500"}`}>
                  {rsvpStatus === "success" ? "Thank you! Your RSVP has been sent." : "Please enter your name and try again."}
                </p>
              )}

              <button type="submit" disabled={rsvpStatus === "sending"} className={`${BUTTON} w-full py-4 mt-2`}>
                {rsvpStatus === "sending" ? "Sending..." : "Submit RSVP"}
              </button>
              <a
                href={calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 rounded-full border border-[#8DB8E0] bg-white/60 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2B5A8C] hover:bg-white transition"
              >
                <CalendarPlus className="w-4 h-4" />
                Add to Google Calendar
              </a>
            </div>
          </motion.form>
        </div>
      </section>

      {/* ================= WISHES ================= */}
      <section id="wishes" className="relative bg-gradient-to-b from-white via-[#F3F8FD] to-white pt-52 md:pt-64 pb-56 md:pb-72 px-5 overflow-hidden">
        <FlowerStrip position="top" />
        <FlowerStrip position="bottom" />
        <Bloom src={BG.flowerA} className="w-16 top-[45%] -left-5" />
        <Bloom src={BG.flowerB} className="w-12 top-[70%] -right-3" delay={2} />
        <div className="relative z-10 max-w-md mx-auto text-center">
          <motion.div {...reveal}>
            <h2 className={`${SCRIPT} text-7xl leading-[1.15]`}>Wishes</h2>
            <Eyebrow className="mt-3">For the happy couple</Eyebrow>
            <p className="mt-5 font-playfair italic text-[15px] leading-relaxed text-[#1F3A5F]/90">
              Leave a blessing, a memory or a few kind words for {coupleNames} as they begin their forever.
            </p>
          </motion.div>

          <motion.form {...reveal} onSubmit={onWishSubmit} className={`relative mt-10 rounded-[2rem] ${GLASS} p-6 md:p-8 text-left`}>
            <InnerBorder shape="rounded-[1.6rem]" />
            <div className="relative space-y-4">
              <input
                type="text"
                required
                placeholder="Your name"
                value={wishForm.name}
                onChange={(e) => {
                  setWishStatus("idle");
                  setWishForm((p) => ({ ...p, name: e.target.value }));
                }}
                className={INPUT}
              />
              <div className="relative">
                <textarea
                  rows={5}
                  required
                  maxLength={500}
                  placeholder="Write your wish..."
                  value={wishForm.message}
                  onChange={(e) => {
                    setWishStatus("idle");
                    setWishForm((p) => ({ ...p, message: e.target.value }));
                  }}
                  className={`${INPUT} resize-none`}
                />
                <span className="absolute right-4 bottom-3 text-[10px] text-[#1F3A5F]/40">{wishForm.message.length}/500</span>
              </div>

              {(wishStatus === "success" || wishStatus === "error") && (
                <p className={`text-center text-xs font-semibold tracking-wider uppercase ${wishStatus === "success" ? "text-emerald-600" : "text-red-500"}`}>
                  {wishStatus === "success" ? "Your wish was sent with love" : "Please complete the form"}
                </p>
              )}

              <button type="submit" disabled={wishStatus === "sending"} className={`${BUTTON} w-full py-4`}>
                <Send className="w-4 h-4" />
                {wishStatus === "sending" ? "Sending..." : "Send Wish"}
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative bg-gradient-to-b from-[#1F3D66] to-[#12264A] text-white px-6 pt-14 pb-24 overflow-hidden text-center">
        <Bloom src={BG.flowerA} className="w-20 -bottom-6 -right-6 opacity-60" />
        <p className="font-names text-5xl text-white/95">
          {couple.first[0]} &amp; {couple.second[0]}
        </p>
        <p className="mt-4 font-playfair italic text-[15px] text-white/75">Thank you for being part of our love story.</p>
        <span className="block w-10 h-px bg-[#9CC4EA]/50 mx-auto my-7" />
        <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#9CC4EA]">
          © {date.year} {coupleNames}
        </p>
        <p className="mt-3 font-sans text-[11px] text-white/60">
          Want a beautiful wedding website like this? Create yours with{" "}
          <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074" className="underline underline-offset-2 text-white/90 font-semibold">
            invitemint
          </a>
        </p>
      </footer>
    </div>
  );
}
