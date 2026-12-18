import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Suspense } from "react";

export const metadata = {
  title: "Officer Login · PCEA NTC Youth",
};

export default function LoginPage() {
  return (
    <div className="min-h-dvh grid lg:grid-cols-[1fr_1.05fr] bg-cream-50">
      {/* Brand panel: full height on desktop, compact header on phone */}
      <aside className="relative rail-bar text-white overflow-hidden px-5 pt-6 pb-16 lg:p-12 flex flex-col lg:justify-between">
        <div aria-hidden className="absolute -top-24 -right-24 size-[420px] rounded-full bg-gold-500/15 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-24 size-[380px] rounded-full bg-primary/40 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <span className="grid place-items-center size-12 lg:size-14 rounded-xl bg-white shadow-[0_10px_30px_-12px_rgba(240,196,0,0.6)]">
            <Image src="/pcea-youth-crest.png" alt="PCEA Youth Fellowship" width={48} height={48} className="size-10 lg:size-12 object-contain" priority />
          </span>
          <span className="leading-tight">
            <span className="block text-base lg:text-lg font-semibold">Youth Fellowship</span>
            <span className="block text-[10px] lg:text-[11px] uppercase tracking-[0.16em] text-gold-400">PCEA Nanyuki Town Church</span>
          </span>
        </div>

        <div className="relative hidden lg:block max-w-lg">
          <p className="text-3xl xl:text-4xl font-semibold leading-tight tracking-tight">
            “Be diligent to present yourself approved to God, a worker who does not need to be ashamed.”
          </p>
          <p className="mt-4 text-white/60 text-sm">2 Timothy 2:15</p>
        </div>

        <p className="relative hidden lg:block text-white/40 text-xs">Officers&apos; workspace</p>
      </aside>

      {/* Form */}
      <main className="relative flex flex-col justify-center px-4 sm:px-6 lg:px-12 pb-10 lg:py-12 -mt-10 lg:mt-0">
        <div className="w-full max-w-md mx-auto">
          <div className="card-soft !rounded-2xl !bg-white p-6 sm:p-8">
            <div className="inline-grid place-items-center size-10 rounded-lg bg-primary/10 text-primary mb-4">
              <ShieldCheck className="size-5" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 tracking-tight">Officer sign in</h1>
            <p className="text-sm text-navy-600 mt-1 mb-6">
              For the chairman, vice chairman, treasurer, secretary and vice secretary.
            </p>
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-navy-500">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-navy-900 transition">
              <ArrowLeft className="size-3.5" /> Public site
            </Link>
            <span>Lost access? Contact the chairman.</span>
          </div>
        </div>
      </main>
    </div>
  );
}
