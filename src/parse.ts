// Gränsen: här kontrollerar du det som kommer utifrån. Följ stegen i README.
//
// Steg 3: skriv isRecord, isWorkoutType, isWorkout och parseWorkouts(data: unknown): Workout[].

export {};

import type { Workout, WorkoutType } from './types.ts';
import { z } from 'zod';


const workoutSchema = z.object({
  id: z.string(),
  type: z.enum(['run', 'strength', 'yoga']),
  minutes: z.number(),
  date: z.string(),
});

const workoutsSchema = z.array(workoutSchema);

export const parseWorkoutsWithZod = (data: unknown): Workout[] => {
    const result = workoutsSchema.safeParse(data);
    if (!result.success) {
        throw new Error(result.error.message);
    }
    return result.data
};

export const isRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null
};

export const isWorkoutType = (value: unknown): value is WorkoutType => {
    return value === "run" || value === "strength" || value === "yoga";
};

export const isWorkout = (value: unknown): value is Workout => {
    return isRecord(value) && typeof value.id === "string" && isWorkoutType(value.type) 
    && typeof value.minutes === "number" && typeof value.date === "string";
};

export const parseWorkouts = (data: unknown): Workout[] => {
    if (!Array.isArray(data)){
        throw new Error("Detta är inte en array");
    }
    return data.filter(isWorkout);
};


