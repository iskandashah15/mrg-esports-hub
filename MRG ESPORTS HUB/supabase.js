import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://ltaqotnasolswvnyiacz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jXuwQLwLjifYSBwK2V1FhA_DqCuuNM_';

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

export { supabase };