import { createClient } from '@supabase/supabase-js';

// Your Supabase project details
const supabaseUrl = 'https://wifvhqdtjuegxmzpryqm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpZnZocWR0anVlZ3htenByeXFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczNTYzMTAsImV4cCI6MjA4MjkzMjMxMH0.Pu-y62dIUbIyioApBbMZHxbHU5oWJjUKSGNLqpyVeMc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
