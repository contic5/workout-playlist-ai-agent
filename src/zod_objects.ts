import { z } from "zod";

export const WorkOutSegment=z.object({
  name:z.string().describe("The name of the workout segment"),
  difficulty:z.int().describe("How difficult the workout segment is").min(1).max(10),
  movement_speed:z.int().describe("How fast you are supposed to move for this workout segment.").min(1).max(10)
});

export const Workout = z.object({
  name: z.string().describe("The name of the workout"),
  difficulty: z.int().describe("How difficult the workout is").min(1).max(10),
  segments: z.array(WorkOutSegment),
});

export const Song=z.object({
  song_name: z.string().describe("The song name"),
  artist: z.string().describe("The song artist"),
  duration: z.int().describe("The song_name"),
  segment_name: z.string().describe("The name of the workout segment the song is used for")
});

export const WorkoutMusic=z.object({
  playlist_title: z.string().describe("A playlist title describing the chosen songs"),
  songs:z.array(Song),
});