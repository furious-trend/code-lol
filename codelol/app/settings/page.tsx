// agent-notes: { ctx: "Settings server page loading the current profile then rendering the settings client", deps: ["@/lib/supabase/server", "./SettingsPageClient"], state: "active", last: "sato@2026-12-20" }
import { createClient } from "@/lib/supabase/server";
import SettingsPageClient from "./SettingsPageClient";

export default async function Settings() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id || 'local-guest';

  let profile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('display_name, humor_preference, learning_language')
      .eq('id', userId)
      .single();
    profile = data;
  }

  return (
    <SettingsPageClient 
      initialProfile={profile ?? {}} 
      userId={userId} 
    />
  );
}
