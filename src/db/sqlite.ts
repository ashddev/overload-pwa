import type { Workout } from "./types";

let worker: Worker;
let ready = false;
let queue: (() => void)[] = [];

export function initDB() {
  if (worker) return;
  worker = new Worker(new URL("worker.ts", import.meta.url), {
    type: "module",
  });
  worker.onmessage = (e) => {
    if (e.data.type === "ready") {
      ready = true;
      queue.forEach((fn) => fn());
      queue = [];
    }
  };
  worker.postMessage({ type: "init" });
}

function sendWhenReady(msg: any) {
  if (!ready) {
    queue.push(() => worker.postMessage(msg));
  } else {
    worker.postMessage(msg);
  }
}

export function addWorkout(payload: Workout) {
  sendWhenReady({ type: "addWorkout", payload });
}

export function listWorkouts(callback: (rows: any[]) => void) {
  const handler = (e: MessageEvent) => {
    if (e.data.type === "workouts") {
      callback(e.data.payload);
      worker.removeEventListener("message", handler);
    }
  };

  worker.addEventListener("message", handler);
  sendWhenReady({ type: "listWorkouts" });
}
