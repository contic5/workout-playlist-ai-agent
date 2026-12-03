
import { z } from "zod";
import { Workout,WorkoutMusic } from "./zod_objects";

/*
Displays the workout response from ChatGPT
Workout Response contains
Workout name
Workout difficulty
Array of workout segments which contain
  Segment Name
  Segment Difficulty
  Segment Movement Speed
*/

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

  //Unordered list that displays each workout segment
  let workout_segments_ul=document.createElement("ul");
  workout_results.appendChild(workout_segments_ul);
  workout_segments_ul.classList.add("list-group");
  workout_segments_ul.innerHTML="";

  //Create each list item
  for(let segment of json_workout_response["segments"])
  {
    let li=document.createElement("li");
    workout_segments_ul.appendChild(li);
    li.classList.add("list-group-item");

    //Create heading and paragraph element inside the list item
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
  

  let playlist_h1=document.createElement("h1");
  music_results.appendChild(playlist_h1);
  music_results.innerHTML=json_music_response["playlist_title"];

  //Unordered list that displays each song
  let songs_ul=document.createElement("ul");
  music_results.appendChild(songs_ul);
  songs_ul.classList.add("list-group");
  songs_ul.innerHTML="";
  for(let song of json_music_response["songs"])
  {
    let li=document.createElement("li");
    songs_ul.appendChild(li);
    li.classList.add("list-group-item");

    let h3=document.createElement("h3");
    li.appendChild(h3);
    h3.innerHTML=`${song["song_name"]} | ${song["artist"]}`;

    let p=document.createElement("p");
    li.appendChild(p);
    p.innerHTML=`Segment: ${song["segment_name"]} | Duration: ${song["duration"]}`;
  }
}

//Handle OpenAI Music Prompt
async function askOpenAI_music(music_prompt:string)
{
  //Get Data from OpenAI API
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:music_prompt,
      //Convert Zod into JSON so it can be passed as JSON
      json_format:z.toJSONSchema(WorkoutMusic.strict())
    }),
  });

  //Get json_response
  const data = await result.json();
  const response=data.response;
  const json_music_response=JSON.parse(response);
  console.log(json_music_response);

  //Display music response
  display_music_response(json_music_response);
}

//Take the workout response and use it to make a ChatGPT prompt
function construct_music_prompt(json_workout_response:any)
{
  let music_genre_element=document.getElementById("music_genre") as HTMLInputElement;

  //Find the user's selected music genere
  let music_genre=music_genre_element.value;

  let music_prompt=`Select some ${music_genre} workout songs for this workout\n`;

  //Add the workout name
  music_prompt+=`${json_workout_response["name"]}\n`;

  //Add the information for each workout segment, including name, difficulty and workout speed
  for(let segment of json_workout_response["segments"])
  {
    music_prompt+=`${segment.name} | Difficulty:${segment.difficulty}/10 | Movement Speed ${segment.movement_speed}/10`;
  }

  return music_prompt;
}

//Handle OpenAI Workout Prompt
async function askOpenAI_workout(workout_prompt:string) 
{
  //Get Data from OpenAI API
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:workout_prompt,
      //Convert Zod into JSON so it can be passed as JSON
      json_format:z.toJSONSchema(Workout.strict())
    }),
  });

  //Get json_response
  const data = await result.json();
  const response=data.response;
  const json_workout_response=JSON.parse(response);
  console.log(json_workout_response);

  //Display workout response
  display_workout_response(json_workout_response);
  
  //Make music prompt from workout response
  let music_prompt=construct_music_prompt(json_workout_response);
  console.log(music_prompt);

  //Ask OpenAI music prompt
  askOpenAI_music(music_prompt);
}
export function handle_submit()
{

  //Get workout description
  let workout_description_element=document.getElementById("workout_description") as HTMLInputElement;
  workout_description=workout_description_element.innerHTML;

  let workout_prompt=`Divide this workout into parts. 
  ${workout_description}`;

  //Clean left text of prompt
  workout_prompt=workout_prompt.split(/\r?\n/)
  .map(line => line.trimStart())
  .join('\n');

  console.log(workout_prompt);

  //Ask OpenAI workout prompt
  askOpenAI_workout(workout_prompt);
}

//Load initial workout description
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