const { Client } = require('pg');
const fs = require('fs');

const connectionString = 'postgresql://postgres.zlexbgpjhrtcfpfvuenp:7ngx6HjKr26k8NmN@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres';

const client = new Client({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function runSql() {
  const file = process.argv[2];
  if (!file) {
    console.error('Please specify a SQL file.');
    process.exit(1);
  }

  try {
    console.log(`Connecting to run ${file}...`);
    await client.connect();
    const sql = fs.readFileSync(file, 'utf8');
    await client.query(sql);
    console.log(`${file} executed successfully!`);
    await client.end();
  } catch (err) {
    console.error(`Error running ${file}:`, err);
    process.exit(1);
  }
}

runSql();
