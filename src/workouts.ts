// Rena funktioner för träningspassen. Inga sidoeffekter här.
import type { Filter, Workout, WorkoutType } from './types.ts';

export const createWorkout = (type: WorkoutType, minutes: number, date: string): Workout => ({
  id: crypto.randomUUID(),
  type,
  minutes,
  date,
});

export const addWorkout = (workouts: Workout[], workout: Workout): Workout[] => [
  ...workouts,
  workout,
];

export const removeWorkout = (workouts: Workout[], id: string): Workout[] =>
  workouts.filter((workout) => workout.id !== id);

export const filterByType = (workouts: Workout[], filter: Filter): Workout[] =>
  filter === 'all' ? workouts : workouts.filter((workout) => workout.type === filter);

export const totalMinutes = (workouts: Workout[]): number =>
  workouts.reduce((sum, workout) => sum + workout.minutes, 0);

// Buggen i JS-versionen: workout.minuts. TypeScript: Property 'minuts' does not exist on type 'Workout'.
// Returtypen säger också att listan kan vara tom.
export const longestWorkout = (workouts: Workout[]): Workout | undefined =>
  workouts.reduce(
    (longest, workout) => (workout.minutes > longest.minutes ? workout : longest),
    workouts[0],
  );

const assertNever = (value: never): never => {
  throw new Error(`Okänd typ av pass: ${JSON.stringify(value)}`);
};

// Buggen i JS-versionen: 'yoga' saknades, så funktionen gav undefined.
// Med WorkoutType och assertNever säger TypeScript ifrån om ett fall saknas.
export const typeLabel = (type: WorkoutType): string => {
  switch (type) {
    case 'run':
      return 'Löpning';
    case 'strength':
      return 'Styrka';
    case 'yoga':
      return 'Yoga';
    default:
      return assertNever(type);
  }
};
