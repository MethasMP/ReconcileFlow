const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://zlexbgpjhrtcfpfvuenp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpsZXhiZ3BqaHJ0Y2ZwZnZ1ZW5wIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkxNTQ4OSwiZXhwIjoyMDkzNDkxNDg5fQ.PIElqVGY1xTyphp59Nfy_H3XDB5FYMwy85Kk-j40zto';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabase() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test 1: Fetch tables (using RPC or just querying a table)
    const { data, error } = await supabase
      .from('Organization')
      .select('*')
      .limit(1);

    if (error) {
      console.error('Supabase Client Error:', error.message);
      return;
    }

    console.log('Supabase connection successful!');
    console.log('Organizations data (should be empty but reachable):', data);

  } catch (err) {
    console.error('Unexpected error:', err.message);
  }
}

testSupabase();
