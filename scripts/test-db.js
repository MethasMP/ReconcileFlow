const { Client } = require('pg');
const fs = require('fs');

const connectionString = 'postgresql://postgres.zlexbgpjhrtcfpfvuenp:7ngx6HjKr26k8NmN@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres';

const client = new Client({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function initSchema() {
  try {
    console.log('Connecting...');
    await client.connect();
    console.log('Connected. Reading init.sql...');
    const sql = fs.readFileSync('init.sql', 'utf8');
    console.log('Executing SQL...');
    await client.query(sql);
    console.log('Schema initialized successfully!');
    await client.end();
  } catch (err) {
    console.error('Initialization error:', err);
  }
}

initSchema();
