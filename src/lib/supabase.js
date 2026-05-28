import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key || key === 'your-anon-key-here') {
  console.warn(
    '[BYD Home] Supabase env vars not configured — check your .env.local file.\n' +
    'Copy VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from your Supabase project settings.'
  );
}

export const supabase = createClient(url ?? '', key ?? '');
