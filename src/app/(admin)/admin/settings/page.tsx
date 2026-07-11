import { Eyebrow } from "@/components/ui/Eyebrow";
import { SettingsForms } from "@/components/admin/SettingsForms";
import { createClient } from "@/lib/supabase/server";
import type { AboutPage, NowPage, SiteSettings, UsesPage } from "@/lib/types";

// Settings — site config + the about/now/uses singletons, one save per group.
export default async function AdminSettingsPage() {
  const supabase = await createClient();

  const [settings, about, now, uses] = await Promise.all([
    supabase.from("site_settings").select("*").maybeSingle(),
    supabase.from("about_page").select("*").maybeSingle(),
    supabase.from("now_page").select("*").maybeSingle(),
    supabase.from("uses_page").select("*").maybeSingle(),
  ]);

  return (
    <div className="adm-fade">
      <div className="mb-[26px]">
        <Eyebrow className="mb-2.5">system</Eyebrow>
        <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
          settings
        </h1>
      </div>
      <SettingsForms
        settings={(settings.data as SiteSettings | null) ?? null}
        about={(about.data as AboutPage | null) ?? null}
        now={(now.data as NowPage | null) ?? null}
        uses={(uses.data as UsesPage | null) ?? null}
      />
    </div>
  );
}
