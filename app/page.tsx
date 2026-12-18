import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  UserPlus,
  CheckCircle2,
  MapPin,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/footer";
import { fetchLookups } from "@/lib/lookups";
import { YouthIllustration } from "@/components/youth-illustration";

export const revalidate = 300;


export default async function HomePage() {
  const lookups = await fetchLookups().catch(() => null);
  const ministries = lookups?.ministries.filter((m) => m.is_active) ?? [];
  const districts = lookups?.districts.filter((d) => d.is_active) ?? [];

  return (
    <div className="min-h-dvh flex flex-col page-glow">
      <SiteHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-16 pb-12 sm:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            <div className="rise">
              <div className="inline-flex items-center gap-2 rounded-md border border-primary/15 bg-white/70 px-3 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                <span className="size-1.5 rounded-full bg-gold-500" />
                PCEA Nanyuki Town Church
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-navy-900">
                Youth Fellowship
              </h1>
              <p className="mt-5 text-base sm:text-lg text-navy-600 max-w-xl leading-relaxed">
                A community of young people growing in faith, serving in
                ministry, and walking together. Register to join us, or take the
                survey to help shape our programmes.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/register"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-white px-4 h-10 text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_26px_-12px_rgba(48,32,144,0.55)] hover:bg-primary-hover transition"
                >
                  <UserPlus className="size-4" />
                  Register now
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
                </Link>
                <Link
                  href="/survey"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-primary/20 bg-white/80 text-navy-900 px-4 h-10 text-sm font-semibold hover:bg-white transition"
                >
                  <ClipboardList className="size-4 text-primary" />
                  Take the survey
                </Link>
              </div>

              <ul className="mt-8 grid sm:grid-cols-3 gap-3 text-sm text-navy-700">
                <Fact icon={<CheckCircle2 className="size-4 text-primary" />} text="Takes about 2 minutes" />
                <Fact icon={<ShieldCheck className="size-4 text-primary" />} text="Survey is anonymous" />
                <Fact icon={<MapPin className="size-4 text-primary" />} text={districts.length ? `${districts.length} districts` : "All districts"} />
              </ul>
            </div>

            <HeroVisual />
          </div>
        </section>

        {/* MINISTRIES */}
        {ministries.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-700 font-semibold">Serve with us</div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900 mt-1">Our ministries</h2>
              </div>
              <Link href="/register" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                Pick yours <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {ministries.map((m) => (
                <div key={m.id} className="card-soft px-4 py-4 flex items-center gap-3">
                  <span className="grid place-items-center size-9 rounded-lg bg-primary/10 text-primary shrink-0">
                    <HeartHandshake className="size-4.5" />
                  </span>
                  <span className="text-sm font-semibold text-navy-900 leading-tight">{m.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TWO PATHS */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-14">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            <PathCard
              href="/register"
              eyebrow="For ages 13–35"
              title="Registration"
              steps={["Your name, age group and district", "Pick up to 3 ministries", "Submit and you are in"]}
              cta="Open registration"
            />
            <PathCard
              href="/survey"
              eyebrow="Open to all members"
              title="Survey"
              steps={["Anonymous, no name needed", "Tell us what works and what to change", "Shapes our calendar and programmes"]}
              cta="Open survey"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative fade">
      <div className="absolute -inset-3 rounded-[1.4rem] bg-gradient-to-br from-gold-300/50 via-transparent to-primary/25 blur-xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-white/60 shadow-[0_30px_60px_-30px_rgba(15,35,64,0.55)] aspect-[4/3]">
        <YouthIllustration className="absolute inset-0 size-full" />
        <div className="absolute left-4 top-4 rounded-md bg-[#050D18]/60 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-400 font-semibold">
          Youth Fellowship
        </div>
      </div>
    </div>
  );
}

function Fact({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-2 rounded-lg bg-white/60 border border-primary/10 px-3 py-2">
      {icon}
      <span className="font-medium">{text}</span>
    </li>
  );
}

function PathCard({ href, eyebrow, title, steps, cta }: { href: string; eyebrow: string; title: string; steps: string[]; cta: string }) {
  return (
    <Link href={href} className="group card-soft p-6 sm:p-8 transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgba(48,32,144,0.35)]">
      <div className="text-[11px] uppercase tracking-[0.16em] text-gold-700 font-semibold">{eyebrow}</div>
      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900 mt-2">{title}</h3>
      <ol className="mt-4 space-y-2.5">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3 text-sm sm:text-base text-navy-700">
            <span className="grid place-items-center size-6 rounded-md bg-primary text-white text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <div className="mt-6 inline-flex items-center gap-2 text-primary font-semibold text-sm">
        {cta}
        <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
      </div>
    </Link>
  );
}
