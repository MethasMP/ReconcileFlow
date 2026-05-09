const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://zlexbgpjhrtcfpfvuenp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpsZXhiZ3BqaHJ0Y2ZwZnZ1ZW5wIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkxNTQ4OSwiZXhwIjoyMDkzNDkxNDg5fQ.PIElqVGY1xTyphp59Nfy_H3XDB5FYMwy85Kk-j40zto';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testWrite() {
  try {
    console.log('Testing Supabase write access...');
    
    const { data, error } = await supabase
      .from('Organization')
      .insert([
        { name: 'Auverse Test Org', plan: 'Starter' }
      ])
      .select();

    if (error) {
      console.error('Supabase Write Error:', error.message);
      return;
    }

    console.log('Insert successful!', data);

    // Clean up
    const { error: delError } = await supabase
      .from('Organization')
      .delete()
      .eq('id', data[0].id);
      
    if (delError) console.error('Cleanup error:', delError.message);
    else console.log('Cleanup successful.');

  } catch (err) {
    console.error('Unexpected error:', err.message);
  }
}

testWrite();
