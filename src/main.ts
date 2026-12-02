
import { z } from "zod";
import { Workout,WorkoutMusic } from "./zod_objects";

function display_workout_response(json_workout_response:any)
{
  let workout_results=document.getElementById("workout_results") as HTMLElement;
  workout_results.innerHTML="";

  let workout_h1=document.createElement("h1");
  workout_results.appendChild(workout_h1);
  workout_h1.innerHTML=json_workout_response["name"];

  let difficulty_h2=document.createElement("h1");
  workout_results.appendChild(difficulty_h2);
  difficulty_h2.innerHTML=`Difficulty: ${json_workout_response["difficulty"]}/10`;

  let workout_results_ul=document.createElement("ul");
  workout_results.appendChild(workout_results_ul);
  workout_results_ul.classList.add("list-group");
  workout_results_ul.innerHTML="";
  for(let segment of json_workout_response["segments"])
  {
    let li=document.createElement("li");
    workout_results_ul.appendChild(li);
    li.classList.add("list-group-item");

    let h3=document.createElement("h3");
    li.appendChild(h3);
    h3.innerHTML=`${segment["name"]}`;

    let p=document.createElement("p");
    li.appendChild(p);
    p.innerHTML=`Difficulty:${segment["difficulty"]}/10 | Movement Speed:${segment["movement_speed"]}/10`;
  }
}
function display_music_response(json_music_response:any)
{
  let music_results=document.getElementById("music_results") as HTMLElement;
  music_results.innerHTML="";

  let music_results_ul=document.createElement("ul");
  music_results.appendChild(music_results_ul);
  music_results_ul.classList.add("list-group");
  music_results_ul.innerHTML="";
  for(let song of json_music_response["songs"])
  {
    let li=document.createElement("li");
    music_results_ul.appendChild(li);
    li.classList.add("list-group-item");

    let h3=document.createElement("h3");
    li.appendChild(h3);
    h3.innerHTML=`${song["song_name"]} | ${song["artist"]}`;

    let p=document.createElement("p");
    li.appendChild(p);
    p.innerHTML=`Segment: ${song["segment_name"]} | Duration: ${song["duration"]}`;
  }
}
function construct_music_prompt(json_workout_response:any)
{
  let music_genre_element=document.getElementById("music_genre") as HTMLInputElement;
  let music_genre=music_genre_element.value;
  let music_prompt=`Select some ${music_genre} workout songs for this workout\n`;
  music_prompt+=`${json_workout_response["name"]}\n`;
  for(let segment of json_workout_response["segments"])
  {
    music_prompt+=`${segment.name} | Difficulty:${segment.difficulty}/10 | Movement Speed ${segment.movement_speed}/10`;
  }

  return music_prompt;
}
async function askOpenAI_music(music_prompt:string)
{
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:music_prompt,
      json_format:z.toJSONSchema(WorkoutMusic.strict())
    }),
  });

  const data = await result.json();
  const response=data.response;
  const json_music_response=JSON.parse(response);
  console.log(json_music_response);
  display_music_response(json_music_response);
}
async function askOpenAI_workout(workout_prompt:string) 
{
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:workout_prompt,
      json_format:z.toJSONSchema(Workout.strict())
    }),
  });

  const data = await result.json();
  const response=data.response;
  const json_workout_response=JSON.parse(response);
  console.log(json_workout_response);
  display_workout_response(json_workout_response);
  
  let music_prompt=construct_music_prompt(json_workout_response);
  console.log(music_prompt);
  askOpenAI_music(music_prompt);
}
export function handle_submit()
{
  let workout_description_element=document.getElementById("workout_description") as HTMLInputElement;
  workout_description=workout_description_element.innerHTML;
  let workout_prompt=`Divide this workout into parts. 
  ${workout_description}`;

  //Clean left text of prompt
  workout_prompt=workout_prompt.split(/\r?\n/)
  .map(line => line.trimStart())
  .join('\n');

  console.log(workout_prompt);
  askOpenAI_workout(workout_prompt);
}
function setup()
{
  let workout_description_element=document.getElementById("workout_description") as HTMLInputElement;
  workout_description_element.innerHTML=workout_description;
}
let workout_description=`30 Pushups
30 Situps
30 Legups
30 Squats`;
setup();