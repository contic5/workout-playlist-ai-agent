
import { z } from "zod";
import { WorkoutSegments } from "./zod_objects";

async function askOpenAI(prompt:string) 
{
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:prompt,
      json_format:z.toJSONSchema(WorkoutSegments.strict())
    }),
  });

  const data = await result.json();
  const response=data.response;
  console.log(response);
  alert(response);
}
export function handle_submit()
{
  let exercise_description_element=document.getElementById("exercise_description") as HTMLInputElement;
  exercise_description=exercise_description_element.innerHTML;
  let prompt=`Divide this exercise into parts. 
  ${exercise_description}`;

  //Clean left text of prompt
  prompt=prompt.split(/\r?\n/)
  .map(line => line.trimStart())
  .join('\n');

  console.log(prompt);
  askOpenAI(prompt);
}
function setup()
{
  let exercise_description_element=document.getElementById("exercise_description") as HTMLInputElement;
  exercise_description_element.innerHTML=exercise_description;
}
let exercise_description=`30 Pushups
30 Situps
30 Legups
30 Squats`;
setup();