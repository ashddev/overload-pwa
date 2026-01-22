export const create_tables = [
  `PRAGMA foreign_keys = ON`,
  `
    CREATE TABLE IF NOT EXISTS workouts (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            date TEXT NOT NULL,
            osm_type TEXT,
            osm_id INT,
            created_at TEXT NOT NULL,
            last_modified TEXT NOT NULL,
            notes TEXT
        )
    `,
  `CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            name TEXT
        )
    `,
  `
  CREATE TABLE IF NOT EXISTS exercises (
            id INTEGER PRIMARY KEY,
            name TEXT UNIQUE
        )
    `,
  `
    CREATE TABLE IF NOT EXISTS set_facts (
            id INTEGER PRIMARY KEY,
            workout_id INT,
            user_id INT,
            exercise_id INT,
            set_id INT,
            reps INT,
            weight REAL,
            unit TEXT,
            seconds_rest INT,
            executed INT,
            notes TEXT,
            constraint fk_workout
                FOREIGN KEY (workout_id)
                REFERENCES workouts(id)
            constraint fk_user
                FOREIGN KEY (user_id)
                REFERENCES users(id)
            constraint fk_exercise
                FOREIGN KEY (exercise_id)
                REFERENCES exercises(id)
        )`,
] as const;

export const insert_workout = `
    INSERT INTO workouts (
    name, 
    date, 
    osm_type, 
    osm_id, 
    created_at, 
    last_modified, 
    notes
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
`;
