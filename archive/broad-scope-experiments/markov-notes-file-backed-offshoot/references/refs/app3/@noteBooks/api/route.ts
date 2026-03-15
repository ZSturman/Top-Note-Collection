import { NoteBookT } from "@/types/data";

// app/noteCards/api/route.ts
export async function getData(): Promise<NoteBookT[]> {
  const res = await fetch("http://localhost:8000/note-books");
  const data = await res.json();
  return data;
}