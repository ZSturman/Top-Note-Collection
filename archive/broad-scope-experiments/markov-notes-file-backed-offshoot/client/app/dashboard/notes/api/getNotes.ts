import { NoteType } from "../types";

export async function getNotes(): Promise<NoteType[]> {
  const res = await fetch(`http://localhost:8000/notes`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}