import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/footer";

export const metadata = {
  title: "Thank you · PCEA NTC Youth Fellowship",
};

export default function SurveyThanksPage() {
  return (
    <div className="min-h-dvh flex flex-col page-glow">
      <SiteHeader />
      <main className="flex-1 px-4 sm:px-6 py-10 sm:py-16">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center rise">
            <div className="inline-grid place-items-center size-14 sm:size-16 rounded-full bg-gold-200 text-gold-800 mb-5">
              <Heart className="size-7 sm:size-8 fill-current" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">Asante sana!</h1>
            <p className="mt-3 text-sm sm:text-base text-navy-700 leading-relaxed">
              Your answers are in. Be blessed as you help us serve God in this
              ministry.
            </p>
            <p className="mt-1 text-sm text-navy-500">PCEA NTC Youth Fellowship</p>
          </div>

          <div className="rail-bar rounded-2xl text-white p-5 sm:p-6 relative overflow-hidden fade">
            <div aria-hidden className="absolute -top-16 -right-16 size-56 rounded-full bg-gold-500/25 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <span className="grid place-items-center size-12 rounded-xl bg-white shrink-0">
                <Image src="/pcea-youth-crest.png" alt="" width={40} height={40} className="size-10 object-contain" />
              </span>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-bold leading-tight">One more thing: help us test Haven</h2>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  Haven is a new national platform, made in Kenya, to keep you connected to Christ, your church family and the
                people you love, with daily inspiration and good vibes wherever
                you go. It&apos;s
                  now in private testing on the Google Play Store. If you&apos;d like to
                  support its development, join the pilot and we&apos;ll send you a
                  private invite on WhatsApp.
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-white/60">
                  <ShieldCheck className="size-3.5 shrink-0 mt-0.5" />
                  Your survey stays anonymous. Joining the pilot is separate.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                  <Link
                    href="/pilot?after=survey#pilot"
                    className="group inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 transition"
                  >
                    Count me in <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center h-10 px-5 rounded-lg text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition"
                  >
                    No thanks, back home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
