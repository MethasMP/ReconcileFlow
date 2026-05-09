import { ingestInvoicesFromCSV } from './src/lib/services/data-ingestion';
import * as fs from 'fs';

// We need to setup aliases or use relative paths for node to work if we don't have ts-node
// Actually, I'll just run a simple test within the Next.js environment if possible, 
// but since I'm in a shell, I'll use a specialized test script that uses the compiled files or just ts-node.

// Let's use npx tsx to run the test script directly with typescript support
const csv = fs.readFileSync('test_invoices.csv', 'utf8');

async function test() {
  try {
    console.log('Starting ingestion test...');
    const result = await ingestInvoicesFromCSV(csv);
    console.log('Ingestion result:', JSON.stringify(result, null, 2));
  } catch (e) {
    console.error('Test failed:', e);
  }
}

test();
