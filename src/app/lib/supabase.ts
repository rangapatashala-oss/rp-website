import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

// Supabase client configuration without strict typing for now
const supabaseUrl = environment.supabaseUrl;
const supabaseKey = environment.supabaseAnonKey;

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

// Database table names - updated to match your Supabase tables
export const TABLES = {
  COURSES: 'Courses_V2',
  FORMS: 'Forms_V2',
  USERS: 'users'
} as const;
