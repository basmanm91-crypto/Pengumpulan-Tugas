const supabaseUrl = "https://iqoqaatykdqlgqnbzvpw.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlxb3FhYXR5a2RxbGdxbmJ6dnB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExODkwNzEsImV4cCI6MjA5Njc2NTA3MX0.lruF0uAL5GKGJAFCXUGbkws0SC3tiSaUxFrKUEoIvF4";

const supabaseClient =
supabase.createClient(
supabaseUrl,
supabaseKey
);