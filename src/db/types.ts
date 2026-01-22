export type Workout = {
  name: string;
  date: string;
  osm_type: "relation" | "way" | "node" | null;
  osm_id: number | null;
  created_at: string;
  last_modified: string;
  notes: string | null;
};
