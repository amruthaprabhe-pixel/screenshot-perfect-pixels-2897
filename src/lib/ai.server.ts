import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

export type AiFailure = "credits" | "busy" | "blocked" | "unavailable";
export type AiResult = { ok: true; text: string } | { ok: false; reason: AiFailure };

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface JsonFormat {
  name: string;
  schema: Record<string, unknown>;
}

function classify(err: unknown): AiFailure {
  if (err instanceof GatewayError) {
    console.error("AI gateway error", err.code, err.httpStatus, err.ids);
    if (err.remote?.code === "content_filter") return "blocked";
    if (err.code === "payment_required") return "credits";
    if (err.code === "rate_limited") return "busy";
  } else {
    console.error("AI call failed", err);
  }
  return "unavailable";
}

/** Runs one model call, reading the stream to its end, and returns the final text. */
export async function runModel(
  instructions: string,
  turns: ChatTurn[],
  format?: JsonFormat,
): Promise<AiResult> {
  try {
    const input = turns.map((t) => ({ role: t.role, content: t.content }));
    const stream = format
      ? await streamResponse({
          model: "openai/gpt-6-astra",
          instructions,
          input,
          text: {
            format: { type: "json_schema", name: format.name, schema: format.schema, strict: true },
          },
        })
      : await streamResponse({ model: "openai/gpt-6-astra", instructions, input });
    let text = "";
    let completed = false;
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
      else if (event.type === "response.completed") completed = true;
    }
    if (!completed || text.trim() === "") return { ok: false, reason: "unavailable" };
    return { ok: true, text };
  } catch (err) {
    return { ok: false, reason: classify(err) };
  }
}
