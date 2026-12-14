
import { env } from "../config/env.js";
import {
  buildDaxPrompt,
  type DaxGenerationInput,
} from "./dax.service.js";

interface OllamaResponse {
  response: string;
  done: boolean;
}

export async function generateDaxWithOllama(
  input: DaxGenerationInput
): Promise<string> {
  if (!input.question.trim()) {
    throw new Error("A business question is required.");
  }

  if (input.model.length === 0) {
    throw new Error("Semantic model metadata is required.");
  }

  const prompt = buildDaxPrompt(input);

  const response = await fetch(
    `${env.OLLAMA_BASE_URL}/api/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.OLLAMA_MODEL,
        prompt,
        stream: false,
        format: "json",
      }),
      signal: AbortSignal.timeout(60000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Ollama request failed with status ${response.status}.`
    );
  }

  const result = (await response.json()) as OllamaResponse;

  if (!result.response) {
    throw new Error("Ollama returned an empty response.");
  }

  let parsed: {
    dax?: string;
    explanation?: string;
    requiresClarification?: boolean;
  };

  try {
    parsed = JSON.parse(result.response);
  } catch {
    throw new Error("Ollama returned invalid JSON.");
  }

  if (parsed.requiresClarification) {
    throw new Error(
      parsed.explanation || "The business question needs clarification."
    );
  }

  if (!parsed.dax?.trim()) {
    throw new Error("Ollama did not generate a DAX query.");
  }

  return parsed.dax.trim();
}
