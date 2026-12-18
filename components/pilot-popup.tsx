"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Smartphone, X } from "lucide-react";

const KEY = "haven-pilot-popup-v1";
const SHOW_ON = ["/", "/survey"];

/** One-time invitation to pilot the Haven app and church system. */
export function PilotPopup() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!SHOW_ON.includes(pathname)) return;
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    const t = setTimeout(() => setOpen(true), pathname === "/survey" ? 2500 : 1500);
    return () => clearTimeout(t);
  }, [pathname]);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="pilot-popup-title">
      <div className="absolute inset-0 bg-[#050D18]/55 backdrop-blur-[2px]" onClick={close} />
      <div className="relative w-full max-w-md rounded-2xl bg-white overflow-hidden shadow-[0_30px_70px_-20px_rgba(5,13,24,0.6)] rise">
        <div className="rail-bar text-white px-5 pt-5 pb-6 relative overflow-hidden">
          <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-500/25 blur-3xl" />
          <button onClick={close} aria-label="Close" className="absolute right-3 top-3 size-8 grid place-items-center rounded-full text-white/70 hover:text-white hover:bg-white/10">
            <X className="size-4" />
          </button>
          <div className="relative flex items-center gap-3">
            <span className="grid place-items-center size-12 rounded-xl bg-white shrink-0">
              <Image src="/pcea-youth-crest.png" alt="" width={40} height={40} className="size-10 object-contain" />
            </span>
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-gold-400 font-semibold">Be part of something new</div>
              <h2 id="pilot-popup-title" className="text-xl font-bold leading-tight">Help us pilot Haven</h2>
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className="text-sm text-navy-700 leading-relaxed">
            <strong>Haven</strong> is PCEA&apos;s national platform, an app and
            system for congregations across the country, coming to the Google
            Play Store. We are inviting young people to support the
            pilot: try it first and tell us what to improve. Leave your name and
            WhatsApp number and we will reach out when the pilot starts.
          </p>
          <p className="mt-2 text-xs text-navy-500">
            Separate from the survey: the survey stays anonymous.
          </p>
          <div className="mt-5 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <button onClick={close} className="h-10 px-4 rounded-lg text-sm font-semibold text-navy-700 hover:bg-navy-50">
              Not now
            </button>
            <Link
              href="/pilot#pilot"
              onClick={close}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover"
            >
              <Smartphone className="size-4" /> Join the pilot
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
