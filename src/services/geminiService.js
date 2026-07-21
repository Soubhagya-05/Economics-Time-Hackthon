const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const GEMINI_MODEL = "gemini-3.5-flash";

const SYSTEM_PROMPT = `You are SafeZone Copilot, an Industrial Safety AI.

You help factory supervisors understand industrial risks.
Always answer professionally.
Always prioritize worker safety.
Always explain WHY.
Always give clear recommendations.
Never provide dangerous instructions.
Base every answer on the provided factory data.`;

function getApiKey() {
  return import.meta.env.VITE_GEMINI_API_KEY;
}

function buildFactoryContext(simulationSnapshot) {
  return JSON.stringify(simulationSnapshot, null, 2);
}

function extractGeminiText(responseBody) {
  if (responseBody.output_text) {
    return responseBody.output_text;
  }

  const textParts = responseBody.steps
    ?.filter((step) => step.type === "model_output")
    .flatMap((step) => step.content ?? step.output ?? [])
    .filter((output) => output.type === "text")
    .map((output) => output.text);

  return textParts?.join("\n").trim();
}

export async function askGeminiCopilot({ question, simulationSnapshot }) {
  if (simulationSnapshot.simulationStatus === "idle") {
    return "No active simulation.\n\nCurrent factory status is stable.";
  }

  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error("Missing Gemini API key.");
  }

  const response = await fetch(GEMINI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      system_instruction: SYSTEM_PROMPT,
      input: `Factory data:\n${buildFactoryContext(simulationSnapshot)}\n\nSupervisor question:\n${question}`,
      generation_config: {
        temperature: 0.4,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Gemini request failed.");
  }

  const responseBody = await response.json();
  const answer = extractGeminiText(responseBody);

  if (!answer) {
    throw new Error("Gemini returned an empty answer.");
  }

  return answer;
}
