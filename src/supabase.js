import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ugpipdwmrpbpcboviajs.supabase.co';
const supabaseKey = 'sb_publishable_hhBLBxHDLzWCb7UbeX0-yQ_U4nTg3wE';
export const supabase = createClient(supabaseUrl, supabaseKey);