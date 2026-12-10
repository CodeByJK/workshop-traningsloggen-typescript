// Startpunkten: hittar elementen, håller listan och kopplar ihop allt.
import './style.css';
import type { Filter, Workout, WorkoutType } from './types.ts';
import {
  addWorkout,
  createWorkout,
  filterByType,
  longestWorkout,
  removeWorkout,
  totalMinutes,
} from './workouts.ts';
import { renderSummary, renderWorkout } from './render.ts';
import { fetchJson } from "./api.js";
import { parseWorkoutsWithZod } from "./parse.ts";
import './parse.ts';

// querySelector med ett id ger Element | null. as lovar vilket slags element det är,
// och if-satsen tar hand om null. instanceof hade kontrollerat på riktigt, men det är inte dagens fokus.
const form = document.querySelector('#workout-form') as HTMLFormElement | null;
const typeInput = document.querySelector('#type') as HTMLSelectElement | null;
const minutesInput = document.querySelector('#minutes') as HTMLInputElement | null;
const dateInput = document.querySelector('#date') as HTMLInputElement | null;
const filter = document.querySelector('#filter') as HTMLSelectElement | null;
const list = document.querySelector('#workout-list') as HTMLUListElement | null;
const status = document.querySelector('#status') as HTMLParagraphElement | null;
const summary = document.querySelector('#summary') as HTMLParagraphElement | null;

if (!form || !typeInput || !minutesInput || !dateInput || !filter || !list || !summary || !status) {
  throw new Error('Hittar inte alla element i index.html');
}

// Steg 1: hämta passen från /workouts.json i stället för att börja med en tom lista.
let workouts: Workout[] = [];

const loadWorkouts = async (): Promise<void> => {
  status.textContent = 'Laddar träningspassen...';
   try {
  workouts = await fetchJson('/workouts.json', parseWorkoutsWithZod);
  status.textContent = `${workouts.length} träningspass laddades.`;
  update();
    } catch (error) {
      if (error instanceof Error){
    status.textContent = `Kunde inte ladda träningspassen: ${error.message}`;
    }
   }
};

const update = (): void => {
  const visible = filterByType(workouts, filter.value as Filter);
  list.replaceChildren(...visible.map((workout) => renderWorkout(workout, remove)));
  renderSummary(summary, totalMinutes(visible), longestWorkout(visible));
};

const remove = (id: string): void => {
  workouts = removeWorkout(workouts, id);
  update();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // Buggen i JS-versionen: .value är alltid en sträng, så totalen blev '0' + '30' + '45' = '03045'.
  // createWorkout kräver minutes: number, så TypeScript tvingar fram Number().
  const workout = createWorkout(
    typeInput.value as WorkoutType,
    Number(minutesInput.value),
    dateInput.value,
  );
  workouts = addWorkout(workouts, workout);
  form.reset();
  update();
});

filter.addEventListener('change', update);

loadWorkouts();
