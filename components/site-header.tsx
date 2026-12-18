import Link from "next/link";
import { SecretLogoLink } from "./secret-logo-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 rail-bar shadow-[0_8px_24px_-16px_rgba(5,13,24,0.6)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        <SecretLogoLink variant="light" />
        <nav className="flex items-center gap-1">
          <Link
            href="/register"
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white/75 hover:text-white transition rounded-lg hover:bg-white/10"
          >
            Register
          </Link>
          <Link
            href="/survey"
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white/75 hover:text-white transition rounded-lg hover:bg-white/10"
          >
            Survey
          </Link>
        </nav>
      </div>
    </header>
  );
}
