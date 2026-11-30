import { z } from "zod";

const WorkoutSegments = z.object({
  segments: z.array(z.string()).describe("The segments that are part of this workout."),
});

async function askOpenAI() {
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:prompt,
      format:WorkoutSegments
    }),
  });

  const data = await result.json();
  const response=data.response;
  alert(response);
}
export function handle_submit()
{
  askOpenAI();
}

let prompt=`Break this workout into parts
30 Pushups.
30 Situps.
30 Legups.
30 Squats.
`;