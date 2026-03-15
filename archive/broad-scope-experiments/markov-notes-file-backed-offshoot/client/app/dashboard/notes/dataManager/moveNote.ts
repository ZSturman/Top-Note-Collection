import { getNoteById } from "../api";
import { NoteType } from "../types";

export const moveNote = (noteId: string): Promise<NoteType> => {
  const currentDateTime = new Date();
  const movedNote = getNoteById(noteId);

  console.log("Moving notecard: ", movedNote);

  return movedNote;
};
