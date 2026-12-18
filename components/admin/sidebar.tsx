"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Shield,
  Settings as SettingsIcon,
  Banknote,
  Smartphone,
  LogOut,
  ChevronDown,
  MoreHorizontal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { ROLE_LABELS, type AdminProfile } from "@/lib/types";

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
};

const NAV_BASE: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/pilot", label: "Haven pilot", icon: Smartphone },
  { href: "/admin/registrations", label: "Registrations", icon: Users },
  { href: "/admin/surveys", label: "Surveys", icon: ClipboardList },
  { href: "/admin/payments", label: "Payments", icon: Banknote },
  { href: "/admin/team", label: "Officers", icon: Shield },
];

const NAV_MANAGE: NavItem[] = [
  { href: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

function navFor(role: string): NavItem[] {
  return role === "superadmin" || role === "chairman"
    ? [...NAV_BASE, ...NAV_MANAGE]
    : NAV_BASE;
}

function isActive(pathname: string, item: NavItem) {
  return item.exact ? pathname === item.href : pathname.startsWith(item.href);
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function useLogout() {
  const router = useRouter();
  return React.useCallback(async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }, [router]);
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 min-w-0">
      <span className="grid place-items-center size-9 rounded-lg bg-white shrink-0 shadow-[0_6px_16px_-8px_rgba(240,196,0,0.6)]">
        <Image src="/pcea-youth-crest.png" alt="PCEA Youth Fellowship" width={30} height={30} className="size-7 object-contain" />
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="block text-[13px] font-semibold text-white truncate">Youth Fellowship</span>
          <span className="block text-[10px] uppercase tracking-[0.14em] text-gold-400 truncate">PCEA Nanyuki Town</span>
        </span>
      )}
    </span>
  );
}

/** Dark navy rail, as in the PCEA system */
export function AdminSidebar({ profile }: { profile: AdminProfile }) {
  const pathname = usePathname();
  const logout = useLogout();
  const navItems = navFor(profile.role);

  return (
    <aside className="hidden lg:flex w-60 shrink-0 flex-col rail-bar text-white sticky top-0 h-dvh border-r border-white/5">
      <div className="px-4 pt-5 pb-4 border-b border-white/10">
        <Link href="/admin" className="block">
          <Brand />
        </Link>
      </div>

      <nav className="flex-1 px-2.5 py-4 overflow-y-auto">
        <p className="px-3 mb-2 text-[10px] uppercase tracking-[0.14em] text-white/40 font-semibold">
          Workspace
        </p>
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-2.5 px-3 h-9 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-gold-500/15 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                )}
              >
                {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-gold-500" />}
                <Icon className={cn("size-[17px]", active ? "text-gold-400" : "text-white/45 group-hover:text-white/80")} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="size-8 rounded-full bg-gold-500 text-navy-950 grid place-items-center font-bold text-[11px] shrink-0">
            {initials(profile.full_name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-semibold text-white truncate leading-tight">{profile.full_name}</div>
            <div className="text-[10px] text-white/50 mt-0.5">{ROLE_LABELS[profile.role]}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-1 w-full flex items-center justify-center gap-2 h-8 rounded-md text-[11px] font-medium text-white/60 hover:text-white hover:bg-white/5 transition"
        >
          <LogOut className="size-3.5" /> Sign out
        </button>
      </div>
    </aside>
  );
}

/** Top bar: page title + user menu */
export function AdminTopBar({ profile }: { profile: AdminProfile }) {
  const pathname = usePathname();
  const logout = useLogout();
  const [open, setOpen] = React.useState(false);
  const title = pageTitle(pathname);

  return (
    <header className="sticky top-0 z-20 h-14 flex items-center justify-between gap-3 px-4 sm:px-6 bg-white/80 backdrop-blur-md border-b border-primary/10 lg:bg-white/70">
      <div className="flex items-center gap-3 min-w-0">
        <Link href="/admin" className="lg:hidden shrink-0 rounded-lg rail-bar p-1">
          <Brand compact />
        </Link>
        <div className="min-w-0">
          <p className="hidden sm:block text-[10px] uppercase tracking-[0.14em] text-navy-500 font-semibold">
            PCEA Nanyuki Town Church · Youth
          </p>
          <h2 className="text-base font-semibold text-navy-900 leading-tight truncate">{title}</h2>
        </div>
      </div>

      <div className="relative shrink-0">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 pl-1 pr-2.5 h-9 rounded-full bg-white hover:bg-navy-50 border border-primary/15 transition"
          aria-expanded={open}
        >
          <div className="size-7 rounded-full bg-primary text-white grid place-items-center font-semibold text-[10px]">
            {initials(profile.full_name)}
          </div>
          <span className="text-xs font-medium text-navy-800 hidden sm:inline">{profile.full_name.split(" ")[0]}</span>
          <ChevronDown className="size-3 text-navy-400" />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden />
            <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-primary/10 shadow-[0_16px_40px_-16px_rgba(48,32,144,0.35)] z-20 overflow-hidden">
              <div className="px-4 py-3 border-b border-primary/10">
                <div className="text-sm font-semibold text-navy-900 truncate">{profile.full_name}</div>
                <div className="text-[11px] text-navy-500 mt-0.5">{ROLE_LABELS[profile.role]}</div>
              </div>
              <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-navy-700 hover:bg-navy-50 transition">
                <LogOut className="size-4" /> Sign out
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

/** Phone bottom nav: 4 main pages + More (everything else, and sign out) */
export function AdminBottomNav({ profile }: { profile: AdminProfile }) {
  const pathname = usePathname();
  const logout = useLogout();
  const all = navFor(profile.role);
  const main = all.slice(0, 4);
  const rest = all.slice(4);
  const [open, setOpen] = React.useState(false);
  const restActive = rest.some((i) => isActive(pathname, i));

  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {open && (
        <div className="lg:hidden fixed inset-0 z-40" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-[#050D18]/50 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-20px_40px_-20px_rgba(15,35,64,0.5)]">
            <div className="flex items-center justify-between mb-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-navy-900 truncate">{profile.full_name}</div>
                <div className="text-[11px] text-navy-500">{ROLE_LABELS[profile.role]}</div>
              </div>
              <button onClick={() => setOpen(false)} className="size-9 grid place-items-center rounded-full hover:bg-navy-50" aria-label="Close menu">
                <X className="size-5 text-navy-600" />
              </button>
            </div>
            <div className="grid gap-1">
              {rest.map((item) => {
                const Icon = item.icon;
                const active = isActive(pathname, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 h-12 rounded-lg text-sm font-medium",
                      active ? "bg-primary/10 text-primary" : "text-navy-800 hover:bg-navy-50"
                    )}
                  >
                    <Icon className="size-5" />
                    {item.label}
                  </Link>
                );
              })}
              <button onClick={logout} className="flex items-center gap-3 px-3 h-12 rounded-lg text-sm font-medium text-terracotta-500 hover:bg-red-50">
                <LogOut className="size-5" /> Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 rail-bar grid grid-cols-5 h-16 pb-[env(safe-area-inset-bottom)] box-content">
        {main.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition",
                active ? "text-white" : "text-white/55"
              )}
            >
              {active && <span className="absolute top-0 h-[3px] w-8 rounded-b bg-gold-500" />}
              <Icon className={cn("size-5", active && "text-gold-400")} />
              {item.label}
            </Link>
          );
        })}
        <button
          onClick={() => setOpen(true)}
          className={cn(
            "relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition",
            restActive ? "text-white" : "text-white/55"
          )}
          aria-label="More"
        >
          {restActive && <span className="absolute top-0 h-[3px] w-8 rounded-b bg-gold-500" />}
          <MoreHorizontal className={cn("size-5", restActive && "text-gold-400")} />
          More
        </button>
      </nav>
    </>
  );
}

function pageTitle(pathname: string): string {
  if (pathname === "/admin") return "Dashboard";
  if (pathname.startsWith("/admin/registrations")) return "Registrations";
  if (pathname.startsWith("/admin/surveys")) return "Surveys";
  if (pathname.startsWith("/admin/pilot")) return "Haven pilot";
  if (pathname.startsWith("/admin/payments")) return "Payments";
  if (pathname.startsWith("/admin/team")) return "Officers";
  if (pathname.startsWith("/admin/settings")) return "Settings";
  return "Admin";
}
