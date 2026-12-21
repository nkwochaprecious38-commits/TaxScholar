import { createClient } from '@/lib/supabase/server';
import SettingsForm from '@/components/SettingsForm';
import { PageHead } from '@/components/AppUI';

export const metadata = { title: 'Settings' };
export default async function Settings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from('ts_profiles').select('full_name,firm_name').eq('id', user!.id).maybeSingle();
  return <div className="fade-in"><PageHead title="Settings" sub="Manage your profile and password." />
    <SettingsForm email={user!.email ?? ''} name={profile?.full_name ?? (user!.user_metadata?.full_name as string) ?? ''} firm={profile?.firm_name ?? (user!.user_metadata?.firm_name as string) ?? ''} /></div>;
}
