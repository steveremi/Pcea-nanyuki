import { MessageCircle, Smartphone } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDateShort } from "@/lib/utils";

export const metadata = { title: "Haven pilot · PCEA NTC Youth Admin" };
export const dynamic = "force-dynamic";

type Signup = { id: string; full_name: string; whatsapp: string; created_at: string };

function waLink(n: string) {
  const digits = n.replace(/\D/g, "");
  const intl = digits.startsWith("254") ? digits : `254${digits.replace(/^0/, "")}`;
  return `https://wa.me/${intl}`;
}

export default async function PilotAdminPage() {
  const supabase = await createClient();
  const { data, count } = await supabase
    .from("haven_pilot_signups")
    .select("id, full_name, whatsapp, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(500);
  const list = (data ?? []) as Signup[];

  return (
    <div className="space-y-3 max-w-[1100px] mx-auto w-full">
      <div className="card-soft !rounded-xl p-4 flex items-center gap-3">
        <span className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">
          <Smartphone className="size-5" />
        </span>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-wider text-navy-500 font-semibold">Haven pilot volunteers</div>
          <div className="text-xl font-bold text-navy-900">{count ?? list.length}</div>
        </div>
      </div>

      <div className="card-soft !rounded-xl overflow-hidden">
        {list.length === 0 ? (
          <div className="py-14 text-center text-sm text-navy-500">No one has joined the pilot yet.</div>
        ) : (
          <ul className="divide-y divide-primary/10">
            {list.map((s) => (
              <li key={s.id} className="flex items-center gap-3 p-4">
                <div className="size-9 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold text-xs shrink-0">
                  {s.full_name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-navy-900 truncate">{s.full_name}</div>
                  <div className="text-xs text-navy-600 tabular-nums">{s.whatsapp} · {formatDateShort(s.created_at)}</div>
                </div>
                <a
                  href={waLink(s.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:brightness-95"
                >
                  <MessageCircle className="size-4" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
