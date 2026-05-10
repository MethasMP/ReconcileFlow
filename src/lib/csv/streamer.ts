import fs from 'fs';
import Papa from 'papaparse';
import { Transform } from 'stream';

/**
 * High-Performance CSV Streaming Processor
 * Uses Node.js streams to handle large files with constant memory footprint.
 */

export interface StreamConfig {
  filePath: string;
  batchSize?: number;
  onBatch: (batch: any[]) => Promise<void>;
}

export async function processCSVStream(config: StreamConfig): Promise<void> {
  const { filePath, batchSize = 100, onBatch } = config;
  const fileStream = fs.createReadStream(filePath);
  
  let batch: any[] = [];
  const startTime = Date.now();
  let rowCount = 0;

  console.log(`[CSV Streamer] Starting stream processing for: ${filePath}`);

  return new Promise((resolve, reject) => {
    Papa.parse(fileStream, {
      header: true,
      skipEmptyLines: true,
      chunk: async (results, parser) => {
        // PapaParse chunking logic
        parser.pause(); // Pause to handle async batch processing
        
        for (const row of results.data) {
          batch.push(row);
          rowCount++;

          if (batch.length >= batchSize) {
            await onBatch(batch);
            batch = [];
          }
        }
        
        parser.resume();
      },
      complete: async () => {
        // Process remaining rows
        if (batch.length > 0) {
          await onBatch(batch);
        }
        const duration = Date.now() - startTime;
        console.log(`[CSV Streamer] Completed. Total rows: ${rowCount}. Duration: ${duration}ms`);
        resolve();
      },
      error: (error) => {
        console.error(`[CSV Streamer] Error during stream:`, error);
        reject(error);
      }
    });
  });
}
