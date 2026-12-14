
export interface ModelColumn {
  name: string;
  dataType?: string;
}

export interface ModelTable {
  name: string;
  columns: ModelColumn[];
  measures?: string[];
}

export interface DaxGenerationInput {
  question: string;
  model: ModelTable[];
}

export interface DaxGenerationResult {
  dax: string;
  explanation: string;
  requiresClarification: boolean;
}

export function buildDaxPrompt(
  input: DaxGenerationInput
): string {
  const schema = input.model
    .map((table) => {
      const columns = table.columns
        .map((column) => `${column.name} (${column.dataType ?? "unknown"})`)
        .join(", ");

      const measures = table.measures?.join(", ") ?? "None";

      return `Table: ${table.name}\nColumns: ${columns}\nMeasures: ${measures}`;
    })
    .join("\n\n");

  return `
You are a Power BI DAX query assistant.

Generate a read-only DAX query using only the supplied semantic model.

Rules:
- Use only tables, columns, and measures in the schema.
- Never invent model objects.
- Generate one query only.
- Do not generate data modification operations.
- Ask for clarification when the question is ambiguous.
- Do not claim a query has been executed.

Semantic model:
${schema}

Business question:
${input.question}

Return the DAX query and a short explanation.
`;
}
