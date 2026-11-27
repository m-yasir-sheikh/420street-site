"use client";

import { useRef, useState } from "react";

import { useAutoplayVideo } from "@/components/AutoVideo";
import type { Lang } from "@/lib/site";

const TEXT = {
  en: { on: "Sound on", off: "Sound off" },
  th: { on: "เปิดเสียง", off: "ปิดเสียง" },
};

/** The hero film: starts muted (browser rule); the button turns sound on from the beginning. */
export default function HeroFilm({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  useAutoplayVideo(ref);

  function toggleSound() {
    const film = ref.current;
    if (!film) return;

    if (film.muted) {
      film.muted = false;
      film.currentTime = 0;
      film.play()?.catch(() => {});
      setSoundOn(true);
    } else {
      film.muted = true;
      setSoundOn(false);
    }
  }

  return (
    <div className="hero-figure">
      <video ref={ref} id="film-video" autoPlay muted loop playsInline preload="auto" poster="/assets/promo-poster.jpg">
        <source src="/assets/420street-promo-mobile.mp4" type="video/mp4" media="(max-width: 700px)" />
        <source src="/assets/420street-promo.mp4" type="video/mp4" />
      </video>
      <button className="hero-play" type="button" aria-pressed={soundOn} onClick={toggleSound}>
        {soundOn ? "\u{1F507}" : "\u{1F508}"}&nbsp; {soundOn ? TEXT[lang].off : TEXT[lang].on}
      </button>
    </div>
  );
}
