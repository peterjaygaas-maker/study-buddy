import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ntyyofhijlolyfrbfqbd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50eXlvZmhpamxvbHlmcmJmcWJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MjI4MjIsImV4cCI6MjA4MzE5ODgyMn0.PTkyk1w0aONaOqnI26rede6g_WG7fQcIVgwk86U2cXY';

export const supabase = createClient(supabaseUrl, supabaseKey);


