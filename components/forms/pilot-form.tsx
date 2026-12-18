"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PHONE = /^(?:\+?254|0)[17]\d{8}$/;

export function PilotForm() {
  const router = useRouter();
  const supabase = React.useMemo(() => createClient(), []);
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const fullName = name.trim();
    const whatsapp = phone.replace(/\s+/g, "");
    if (fullName.length < 2) return setError("Please enter your name.");
    if (!PHONE.test(whatsapp)) return setError("Enter a valid WhatsApp number, e.g. 0712345678.");
    if (!consent) return setError("Please tick the box so we can reach you on WhatsApp.");

    setBusy(true);
    const { error: dbError } = await supabase
      .from("haven_pilot_signups")
      .insert({ full_name: fullName, whatsapp, consent: true });
    setBusy(false);
    if (dbError) {
      console.error(dbError);
      toast.error("Could not save. Please try again.");
      return;
    }
    try { localStorage.setItem("haven-pilot-popup-v1", "joined"); } catch {}
    const afterSurvey = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("after") === "survey";
    if (afterSurvey) {
      toast.success("Asante! We'll send you a private invite on WhatsApp.");
      router.push("/");
    } else {
      toast.success("Asante! We'll be in touch on WhatsApp. Now the survey, it's anonymous.");
      router.push("/survey");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="pilot_name" required>Your name</Label>
          <Input id="pilot_name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jane Wanjiru" autoComplete="name" maxLength={120} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pilot_whatsapp" required>WhatsApp number</Label>
          <Input id="pilot_whatsapp" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0712345678" inputMode="tel" autoComplete="tel" maxLength={16} />
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-lg border border-primary/15 bg-navy-50/40 p-3 text-sm text-navy-700 cursor-pointer">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-[#302090]" />
        <span>Yes, I&apos;d like to try Haven, and you can contact me on WhatsApp about it.</span>
      </label>

      {error && <p className="text-sm text-terracotta-500">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-primary text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_26px_-12px_rgba(48,32,144,0.55)] hover:bg-primary-hover transition disabled:opacity-60"
      >
        {busy ? <><Loader2 className="size-4 animate-spin" /> Saving…</> : "Sign me up"}
      </button>
    </form>
  );
}
