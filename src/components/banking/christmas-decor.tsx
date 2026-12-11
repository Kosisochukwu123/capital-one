
"use client";

import { Gift, Heart, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import type { Language } from "@/contexts/language-context";

// Set to false to disable all Christmas decorations.
const CHRISTMAS_ON = true;

// Automatically ends at midnight on December 27, 2026.
const CHRISTMAS_ENDS = new Date("2026-12-27T00:00:00");

// Change this key if you want existing users to see the popup again.
const SEEN_KEY = "christmas-popup-2026-v3";

export const isChristmas = () =>
  CHRISTMAS_ON && new Date() < CHRISTMAS_ENDS;

const COLORS = ["#ff4d5e", "#ffd23f", "#3ddc84", "#4cc9ff", "#ff7ae0"];

export function ChristmasLights() {
  if (!isChristmas()) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 flex h-9"
    >
      <style>{`
        @keyframes xmas-twinkle {
          50% { opacity: .35; box-shadow: none; }
        }

        .xmas-bulb {
          animation: xmas-twinkle 1.8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .xmas-bulb { animation: none; }
        }
      `}</style>

      {Array.from({ length: 12 }, (_, i) => {
        const color = COLORS[i % COLORS.length];

        return (
          <div key={i} className="relative flex-1">
            <svg
              viewBox="0 0 40 16"
              preserveAspectRatio="none"
              className="h-4 w-full"
            >
              <path
                d="M0 2 Q20 22 40 2"
                fill="none"
                stroke="#0b2a1e"
                strokeWidth="2"
              />
            </svg>

            <span className="absolute left-1/2 top-[11px] h-1.5 w-1.5 -translate-x-1/2 bg-[#0b2a1e]" />

            <span
              className="xmas-bulb absolute left-1/2 top-4 h-3 w-2 -translate-x-1/2 rounded-b-full rounded-t-[40%]"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 10px 3px ${color}99`,
                animationDelay: `${(i % 3) * 0.6}s`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function SantaHat() {
  if (!isChristmas()) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 48"
      className="pointer-events-none absolute -left-2.5 -top-4 z-10 w-10 -rotate-12 drop-shadow sm:w-11"
    >
      <path
        d="M10 38C12 16 28 4 42 8c9 3 14 10 15 20l-9-8c0 7 1 12 3 18Z"
        fill="#d62839"
      />
      <rect x="5" y="34" width="51" height="11" rx="5.5" fill="#fff" />
      <circle cx="56" cy="30" r="7" fill="#fff" />
    </svg>
  );
}

const messages: Record<
  Language,
  { eyebrow: string; title: string; body: string; wish: string; close: string }
> = {
  en: {
    eyebrow: "A little Christmas message",
    title: "Merry Christmas!",
    body: "To our wonderful customers, thank you for being part of our journey. Your trust means so much to us, and we're grateful to have you with us.",
    wish: "May your home be filled with love, laughter and beautiful memories. And if you can, make someone's day a little brighter this season.",
    close: "Thank you & Merry Christmas",
  },
  fr: {
    eyebrow: "Un petit message de Noël",
    title: "Joyeux Noël !",
    body: "À nos chers clients, merci de faire partie de notre aventure. Votre confiance compte énormément pour nous.",
    wish: "Que votre maison soit remplie d'amour, de joie et de beaux souvenirs. Et si vous le pouvez, illuminez la journée de quelqu'un cette saison.",
    close: "Merci et joyeux Noël",
  },
  es: {
    eyebrow: "Un pequeño mensaje navideño",
    title: "¡Feliz Navidad!",
    body: "A nuestros maravillosos clientes, gracias por formar parte de nuestro camino. Su confianza significa mucho para nosotros.",
    wish: "Que su hogar esté lleno de amor, alegría y recuerdos inolvidables. Y si pueden, hagan que el día de alguien sea un poquito más especial.",
    close: "Gracias y feliz Navidad",
  },
  de: {
    eyebrow: "Eine kleine Weihnachtsbotschaft",
    title: "Frohe Weihnachten!",
    body: "An unsere wunderbaren Kunden: Danke, dass Sie Teil unserer Reise sind. Ihr Vertrauen bedeutet uns sehr viel.",
    wish: "Möge Ihr Zuhause voller Liebe, Freude und schöner Erinnerungen sein. Und wenn Sie können, machen Sie jemandem diese Feiertage eine Freude.",
    close: "Danke und frohe Weihnachten",
  },
  pt: {
    eyebrow: "Uma pequena mensagem de Natal",
    title: "Feliz Natal!",
    body: "Aos nossos queridos clientes, obrigado por fazerem parte da nossa jornada. A sua confiança significa muito para nós.",
    wish: "Que o seu lar esteja cheio de amor, alegria e belas memórias. E, se puder, torne o dia de alguém ainda mais especial nesta época.",
    close: "Obrigado e Feliz Natal",
  },
};

export function ChristmasPopup({
  language,
}: {
  language: Language;
}) {
  const [open, setOpen] = useState(false);
  const m = messages[language] ?? messages.en;

  useEffect(() => {
    if (!isChristmas()) return;

    try {
      if (localStorage.getItem(SEEN_KEY)) return;
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Continue if browser storage is unavailable.
    }

    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071b16]/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="xmas-title"
        className="relative w-full max-w-[420px] overflow-hidden rounded-[30px] border border-[#f5d98b]/70 bg-[#fffdf7] text-center shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
      >
        {/* Festive decorative background */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#b81732] via-[#971329] to-[#681020] px-7 pb-12 pt-10 text-white">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
          <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative mx-auto mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border border-[#ffe5a4]/40 bg-white/10 shadow-lg backdrop-blur">
            <Gift size={37} className="text-[#ffe4a0]" />
            <Sparkles
              size={18}
              className="absolute -right-2 -top-2 text-[#ffe4a0]"
            />
          </div>

          <p className="relative text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffe3a0]">
            {m.eyebrow}
          </p>

          <h2
            id="xmas-title"
            className="relative mt-3 text-[34px] font-extrabold tracking-tight"
          >
            {m.title}
          </h2>

          <div className="relative mx-auto mt-4 flex items-center justify-center gap-2 text-[#ffe3a0]">
            <span className="h-px w-10 bg-[#ffe3a0]/50" />
            <Heart size={14} fill="currentColor" />
            <span className="h-px w-10 bg-[#ffe3a0]/50" />
          </div>
        </div>

        {/* Personal message */}
        <div className="px-7 pb-7 pt-8 sm:px-9">
          <p className="text-[14px] leading-[1.9] text-[#46534c]">
            {m.body}
          </p>

          <div className="my-6 rounded-2xl border border-[#eee5d0] bg-[#fbf7ed] px-5 py-4">
            <p className="text-[13px] leading-[1.85] text-[#725f40]">
              {m.wish}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full rounded-full bg-[#126b45] px-6 py-3.5 text-[13px] font-bold text-white shadow-[0_5px_16px_rgba(18,107,69,0.18)] transition hover:bg-[#0d5637] active:scale-[0.98]"
          >
            {m.close}
          </button>

          <p className="mt-4 text-[10px] font-medium tracking-wide text-[#a49a86]">
            WITH LOVE, THANK YOU FOR BANKING WITH US
          </p>
        </div>
      </div>
    </div>
  );
}
