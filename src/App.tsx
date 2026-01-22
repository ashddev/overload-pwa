import { useEffect, useState } from "react";
import { addWorkout, listWorkouts } from "./db/sqlite";
import type { Workout } from "./db/types";
import { Button } from "./components/ui/button";

const NEW_DATE = new Date().toISOString();
const TEST_WORKOUT: Workout = {
  name: "Chest day",
  date: NEW_DATE.slice(0, 10),
  osm_type: null,
  osm_id: null,
  created_at: NEW_DATE,
  last_modified: NEW_DATE,
  notes: null,
};

export default function App() {
  const [workouts, setWorkouts] = useState<any[]>([]);

  useEffect(() => {
    listWorkouts(setWorkouts);
  }, []);

  return (
    <div className="h-dvh bg-red-100 flex justify-center">
      <div className="w-8/10 bg-blue-100">
        <div className="bg-green-100 py-4">
          <h1 className="font-bold text-5xl">Overload</h1>
        </div>
        <div className="bg-orange-200 h-[10dvh] flex items-center justify-end">
          <Button
            className="text-2xl py-8"
            onClick={() => {
              addWorkout(TEST_WORKOUT);
              listWorkouts(setWorkouts);
              console.log(workouts);
            }}
          >
            {/* <Plus className="size-auto" />  */}
            Log Workout
          </Button>
        </div>
        <ul>
          {workouts.map((w) => (
            <li key={w.id}>
              {w.date} – {w.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
