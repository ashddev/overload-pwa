import sqlite3InitModule, {
  OpfsDatabase,
  type Sqlite3Static,
} from "@sqlite.org/sqlite-wasm";
import { create_tables, insert_workout } from "./queries";
import type { Workout } from "./types";

let sqlite3: Sqlite3Static | null = null;
let db: OpfsDatabase | null = null;

type WorkerMessage =
  | { type: "init" }
  | { type: "listWorkouts" }
  | { type: "addWorkout"; payload: Workout };

const initSQLite = async () => {
  try {
    sqlite3 = await sqlite3InitModule({
      print: console.log,
      printErr: console.error,
    });

    if (!sqlite3.oo1.OpfsDb) throw new Error("OPFS not available");
    db = new sqlite3.oo1.OpfsDb("workout.db");
    for (const q of create_tables) db.exec(q);
    postMessage({ type: "ready" });
  } catch (error: unknown) {
    if (error instanceof Error) console.error(error.name, error.message);
  }
};

function listWorkouts() {
  if (!db) throw new Error("DB not initialized");
  const rows: any[] = [];
  db.exec({
    sql: "SELECT * FROM workouts ORDER BY date DESC",
    rowMode: "object",
    callback: (row: any) => void rows.push(row),
  });
  return rows;
}

function addWorkout(workout: Workout) {
  if (!db) throw new Error("DB not initialized");
  console.log(Object.values(workout));
  try {
    db.exec({
      sql: insert_workout,
      bind: Object.values(workout),
    });
  } catch (error: unknown) {
    if (error instanceof Error) console.error(error.name, error.message);
  }
}

self.onmessage = async (event: MessageEvent<WorkerMessage>) => {
  try {
    switch (event.data.type) {
      case "init":
        await initSQLite();
        postMessage({ type: "ready" });
        break;
      case "listWorkouts":
        postMessage({
          type: "workouts",
          payload: listWorkouts(),
        });
        break;
      case "addWorkout":
        addWorkout(event.data.payload);
        postMessage({ type: "ok" });
        break;
    }
  } catch (err: any) {
    postMessage({ type: "error", error: err.message });
  }
};
