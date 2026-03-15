import { NoteCardT } from "@/types/data";

// app/noteCards/api/route.ts
export async function getData(): Promise<NoteCardT[]> {
  const res = await fetch("http://localhost:8000/note-cards");
  const data = await res.json();
  return data;
}