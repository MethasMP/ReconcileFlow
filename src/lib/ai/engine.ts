import { z } from "zod";

/**
 * AI Validation Sandwich Pattern
 * [Top Bun] -> Input Validation
 * [Meat]     -> AI Processing
 * [Bottom Bun] -> Output Validation
 */

export interface ValidationConfig<I, O> {
  inputSchema: z.ZodSchema<I>;
  outputSchema: z.ZodSchema<O>;
  taskName: string;
}

export async function aiValidationSandwich<I, O>(
  input: any,
  config: ValidationConfig<I, O>,
  aiAction: (validatedInput: I) => Promise<any>
): Promise<O> {
  const startTime = Date.now();

  try {
    // 1. [Top Bun] - Validate Input
    console.log(`[${config.taskName}] Starting Input Validation...`);
    const validatedInput = config.inputSchema.parse(input);

    // 2. [Meat] - AI Action (Probabilistic processing)
    console.log(`[${config.taskName}] Executing AI Processing...`);
    const rawOutput = await aiAction(validatedInput);

    // 3. [Bottom Bun] - Validate & Refine Output
    console.log(`[${config.taskName}] Starting Output Validation...`);
    const validatedOutput = config.outputSchema.parse(rawOutput);

    const duration = Date.now() - startTime;
    // Log performance metrics for Multi-Agent Optimization
    console.log(`[${config.taskName}] Success. Duration: ${duration}ms`);

    return validatedOutput;
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[${config.taskName}] Failed after ${duration}ms:`, error);
    throw error;
  }
}
