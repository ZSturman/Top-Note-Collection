import { NoteCardType } from "../types/noteCardType";

export async function getNoteCards(): Promise<NoteCardType[]> {
  const res = await fetch(`http://localhost:8000/note-cards`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}