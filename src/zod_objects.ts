import { z } from "zod";

export const WorkoutSegments = z.object({
  segments: z.array(z.string()).describe("The segments that are part of this workout."),
});