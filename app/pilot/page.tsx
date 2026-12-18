import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ClipboardList, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/footer";
import { PilotForm } from "@/components/forms/pilot-form";

export const metadata = {
  title: "Survey and Haven pilot · PCEA Nanyuki Town Church Youth Fellowship",
};

export default function PilotPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-dvh page-glow">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-5">
          <section className="text-center">
            <span className="inline-grid place-items-center size-16 rounded-2xl bg-white shadow-[0_10px_30px_-14px_rgba(48,32,144,0.45)]">
              <Image src="/pcea-youth-crest.png" alt="PCEA Youth Fellowship" width={52} height={52} className="size-13 object-contain" priority />
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">Karibu!</h1>
            <p className="mt-2 text-sm sm:text-base text-navy-600 max-w-xl mx-auto">
              There are two ways you can help us today. You can do one, or both.
            </p>
          </section>

          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/survey" className="group card-soft !rounded-2xl !bg-white p-5 flex flex-col gap-3 hover:-translate-y-0.5 transition">
              <span className="size-10 rounded-lg bg-primary text-white grid place-items-center">
                <ClipboardList className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-bold text-navy-900">Take the youth survey</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm text-navy-600">
                  <ShieldCheck className="size-4 text-primary shrink-0" />
                  No name or number needed
                </span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Start the survey <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <a href="#pilot" className="group card-soft !rounded-2xl !bg-white p-5 flex flex-col gap-3 hover:-translate-y-0.5 transition">
              <span className="size-10 rounded-lg bg-gold-500 text-navy-950 grid place-items-center">
                <Smartphone className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-bold text-navy-900">Try the Haven app early</span>
                <span className="mt-1 block text-sm text-navy-600">Be one of the first to use it</span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Tell me more <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </span>
            </a>
          </div>

          <section id="pilot" className="scroll-mt-20 space-y-4">
            <div className="rail-bar rounded-2xl text-white p-6 sm:p-8 relative overflow-hidden">
              <div aria-hidden className="absolute -top-20 -right-20 size-72 rounded-full bg-gold-500/20 blur-3xl" />
              <h2 className="relative text-2xl sm:text-3xl font-bold tracking-tight">Meet Haven</h2>
              <p className="relative mt-3 text-white/85 leading-relaxed">
                Haven is a new national platform, made in Kenya, to keep you connected to Christ, your church family and the
                people you love, with daily inspiration and good vibes wherever
                you go. It&apos;s already
                on the Google Play Store in private testing, and before it opens to
                everyone we&apos;d love some of you to use it first and tell us
                honestly what you think.
              </p>
            </div>

            <div className="card-soft !rounded-2xl !bg-white p-5 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-lg bg-[#25D366]/15 text-[#128C7E]">
                  <MessageCircle className="size-4.5" />
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-navy-900">Count me in</h3>
              </div>
              <p className="mt-2 text-sm text-navy-600">
                Write your name and WhatsApp number. We&apos;ll message you with
                a private invite to install Haven from the Play Store.
              </p>
              <p className="mt-3 flex items-start gap-2 rounded-lg bg-primary/5 border border-primary/10 p-3 text-xs sm:text-sm text-navy-700">
                <ShieldCheck className="size-4 text-primary shrink-0 mt-0.5" />
                Your number is only used to invite you to the Haven pilot. We
                won&apos;t share it or add you to any group without asking, and you
                can ask to be removed at any time. This is separate from the
                survey, which stays anonymous.
              </p>
              <div className="mt-5">
                <PilotForm />
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
