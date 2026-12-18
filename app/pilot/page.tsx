import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ClipboardList,
  MessageCircle,
  Users,
  Megaphone,
  PlayCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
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
          {/* Welcome + two choices */}
          <section className="text-center">
            <span className="inline-grid place-items-center size-16 rounded-2xl bg-white shadow-[0_10px_30px_-14px_rgba(48,32,144,0.45)]">
              <Image src="/pcea-youth-crest.png" alt="PCEA Youth Fellowship" width={52} height={52} className="size-13 object-contain" priority />
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Welcome, Youth Fellowship
            </h1>
            <p className="mt-2 text-sm sm:text-base text-navy-600 max-w-xl mx-auto">
              Two things you can help us with today. Do one or both; they are
              completely separate.
            </p>
          </section>

          <div className="grid sm:grid-cols-2 gap-3">
            <Link
              href="/survey"
              className="group card-soft !rounded-2xl !bg-white p-5 flex flex-col gap-3 hover:-translate-y-0.5 transition"
            >
              <span className="size-10 rounded-lg bg-primary text-white grid place-items-center">
                <ClipboardList className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-bold text-navy-900">Take the youth survey</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm text-navy-600">
                  <ShieldCheck className="size-4 text-primary shrink-0" />
                  Anonymous: no name or number asked
                </span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Start survey <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </span>
            </Link>

            <a
              href="#pilot"
              className="group card-soft !rounded-2xl !bg-white p-5 flex flex-col gap-3 hover:-translate-y-0.5 transition"
            >
              <span className="size-10 rounded-lg bg-gold-500 text-navy-950 grid place-items-center">
                <Smartphone className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-bold text-navy-900">Help test the Haven app</span>
                <span className="mt-1 block text-sm text-navy-600">
                  Support the pilot of PCEA&apos;s national app, coming to the Play Store
                </span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Join the pilot <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </span>
            </a>
          </div>

          {/* Haven pilot */}
          <section id="pilot" className="scroll-mt-20 space-y-4">
            <div className="rail-bar rounded-2xl text-white p-6 sm:p-8 relative overflow-hidden">
              <div aria-hidden className="absolute -top-20 -right-20 size-72 rounded-full bg-gold-500/20 blur-3xl" />
              <div className="relative text-[11px] uppercase tracking-[0.16em] text-gold-400 font-semibold">PCEA national platform</div>
              <h2 className="relative mt-1 text-2xl sm:text-3xl font-bold tracking-tight">Meet Haven</h2>
              <p className="relative mt-3 text-white/80 leading-relaxed">
                Haven is a national platform for PCEA, an app and system for
                congregations across the country: one place to follow church
                news, stay close to your groups, and keep up with services and
                sermons. Haven is coming to the Google
                Play Store. Before it opens to everyone, we are inviting young
                people to support the pilot: try it first and tell us what to
                improve.
              </p>
              <ul className="relative mt-5 grid sm:grid-cols-3 gap-2.5 text-sm">
                <Point icon={<Megaphone className="size-4" />} text="Church news and announcements" />
                <Point icon={<Users className="size-4" />} text="Your groups and fellowship" />
                <Point icon={<PlayCircle className="size-4" />} text="Services and sermons" />
              </ul>
            </div>

            <div className="card-soft !rounded-2xl !bg-white p-5 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-lg bg-[#25D366]/15 text-[#128C7E]">
                  <MessageCircle className="size-4.5" />
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-navy-900">Join the Haven pilot</h3>
              </div>
              <p className="mt-2 text-sm text-navy-600">
                Leave your name and WhatsApp number. We will message you on WhatsApp with how to get Haven from the Play Store when the pilot starts.
              </p>
              <p className="mt-3 flex items-start gap-2 rounded-lg bg-primary/5 border border-primary/10 p-3 text-xs sm:text-sm text-navy-700">
                <ShieldCheck className="size-4 text-primary shrink-0 mt-0.5" />
                This sign-up is separate from the survey. Your name and number are
                used only for the Haven pilot and are never connected to your
                survey answers, which stay anonymous.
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

function Point({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-2 rounded-lg bg-white/10 border border-white/10 px-3 py-2.5">
      <span className="text-gold-400">{icon}</span>
      <span className="text-white/90">{text}</span>
    </li>
  );
}
