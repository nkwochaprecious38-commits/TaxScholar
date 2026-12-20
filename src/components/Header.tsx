import { createClient } from '@/lib/supabase/server';
import HeaderNav from './HeaderNav';

export default async function Header() {
  let signedIn = false;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    signedIn = !!data.user;
  } catch { /* unauthenticated */ }
  return <HeaderNav signedIn={signedIn} />;
}
