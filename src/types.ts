// Appens egna typer.

export type WorkoutType = 'run' | 'strength' | 'yoga';

export type Workout = {
  id: string;
  type: WorkoutType;
  minutes: number;
  date: string; // ÅÅÅÅ-MM-DD
};

export type Filter = WorkoutType | 'all';
