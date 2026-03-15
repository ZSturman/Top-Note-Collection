import { NoteT } from "@/types/data";

// app/noteCards/api/route.ts
export async function getData(): Promise<NoteT[]> {
  const res = await fetch("http://localhost:8000/notes");
  const data = await res.json();
  return data;
}