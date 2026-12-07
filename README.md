# Workshop: Träningsloggen hämtar data

> **Gör den här uppgiften bara om du är klar med förra veckans workshop, [Från JavaScript till TypeScript](https://github.com/chasacademy-sandra-larsson/workshop-js-till-ts-261203).** Är du inte klar gör du klart den i stället.

I förra veckan flyttade du Träningsloggen till TypeScript. Där skrev du `as WorkoutType`, vilket är ett löfte till TypeScript och ingen kontroll. Nu ska passen hämtas från en JSON-fil, och då vet TypeScript ingenting om vad som kommer. Du skriver en generisk fetch och kontrollerar sedan datan vid gränsen, med egna type guards och, om du hinner, med Zod.

Startkoden är lösningen från förra veckan, så du behöver inte utgå från din egen. Det som är nytt:

- `public/workouts.json` och `public/workouts-trasig.json`, med träningspass
- `src/api.ts` och `src/parse.ts`, som är tomma
- `<p id="status">` i `index.html`, för att visa vad som händer
- Zod är redan installerat

## Kom igång

```bash
npm install
npm run dev
```

`npm run check` kör `tsc` och ESLint. Den ska vara grön efter varje steg.

## Steg 0: Titta på datan

Öppna `http://localhost:5173/workouts.json` och `http://localhost:5173/workouts-trasig.json` i webbläsaren. Filerna i `public/` går att hämta direkt.

Jämför filerna. Den trasiga har tre pass som inte stämmer med typen `Workout` i `src/types.ts`. Vilka, och vad är fel? Rätta inget i filerna.

## Steg 1: En generisk fetch

I `src/api.ts`: skriv `fetchJson<T>(url: string): Promise<T>`. Den ska kasta ett fel om `response.ok` är `false`, och annars returnera `response.json()`.

I `src/main.ts`:

1. Hämta `#status` på samma sätt som de andra elementen.
2. Skriv en funktion `load = async (url: string): Promise<void>` som visar "Laddar träningspassen..." i `#status`, hämtar passen med `fetchJson<Workout[]>(url)`, lägger dem i `workouts`, visar hur många pass som laddades och anropar `update()`.
3. Anropa den sist i filen: `void load('/workouts.json')`.

Sex pass ska synas i listan.

## Steg 2: Den trasiga filen

Byt till `load('/workouts-trasig.json')`.

- Vad händer på sidan? Vad står i konsolen?
- Filtrera på löpning. Vad blir totalen?
- Sa TypeScript något? Varför inte?

Känner du igen totalen från förra veckan?

## Steg 3: Gränsen

I `src/parse.ts` skriver du kontrollen av det som kommer utifrån.

1. `isRecord(value: unknown): value is Record<string, unknown>`. Den svarar på frågan: är det här ett objekt som man kan läsa fält ur?

   ```ts
   const isRecord = (value: unknown): value is Record<string, unknown> =>
     typeof value === 'object' && value !== null;
   ```

2. `isWorkoutType(value: unknown): value is WorkoutType`. Tips: lägg typerna i en lista och använd `some`.
3. `isWorkout(value: unknown): value is Workout`. Kontrollera alla fyra fält.
4. `parseWorkouts(data: unknown): Workout[]`. Kasta ett fel om `data` inte är en array. Annars returnerar du `data.filter(isWorkout)`.

Använd den i `load`: `parseWorkouts(await fetchJson<unknown>(url))`.

Vilka pass syns nu, och vad blev totalen? Hovra över `data.filter(isWorkout)`. Vilken typ blev det?

## Steg 4: En generisk fetch med kontroll

Nu kombinerar vi steg 1 och 3. Ändra `fetchJson` så att den tar emot en funktion som kontrollerar datan:

```ts
fetchJson<T>(url: string, parse: (data: unknown) => T): Promise<T>
```

Inne i funktionen: spara `response.json()` i en variabel av typen `unknown`, och returnera `parse(data)`.

I `load`: `workouts = await fetchJson(url, parseWorkouts)`.

- Hovra över `fetchJson`. Vad blev `T`, och var kom den ifrån?
- Varför behöver du inte skriva `<Workout[]>` längre?

## Steg 5: När något går fel

Lägg en `try`/`catch` runt hämtningen i `load` och visa felet i `#status`. Kom ihåg att `error` har typen `unknown` i `catch`.

Testa med `load('/finns-inte.json')`.

- Vilket fel får du?
- Varför var `response.ok` `true`? Tips: titta på svaret under Network i DevTools.

## Extra A: Samma kontroll med Zod

Skapa `src/zod.ts` med ett `WorkoutSchema`. Använd `z.object`, `z.string`, `z.number` och `z.enum`. Skriv sedan:

```ts
export const parseWorkoutsZod = (data: unknown): Workout[] => z.array(WorkoutSchema).parse(data);
```

Byt `parseWorkouts` mot `parseWorkoutsZod` i `load`, och ladda den trasiga filen.

- Vad händer nu? Läs felmeddelandet.
- Vad är bäst för en träningslogg: att stoppa hela listan, eller att hoppa över de trasiga passen?
- Gör en variant som hoppar över trasiga pass, med `WorkoutSchema.safeParse` på ett pass i taget.
- Jämför `z.infer<typeof WorkoutSchema>` med `Workout` i `types.ts`.

## Extra B: Hur många hoppades över?

Visa i `#status` hur många pass som laddades och hur många som hoppades över, till exempel "3 pass laddade, 3 hoppades över".

## Extra C: localStorage

Spara passen i `localStorage` varje gång listan ändras. När sidan laddas läser du dem därifrån, med samma `parseWorkouts`, och hämtar bara från JSON-filen om det inte finns något sparat. Varför behövs kontrollen även här?

## Efter workshoppen

- [Narrowing: type predicates (TypeScript-handboken)](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [Zod: Basic usage](https://zod.dev/basics)
