import { NoteType } from "../types";

export const removeNoteFromStack = (note: NoteType): NoteType => {
    const currentDateTime = new Date();
    const updatedNote = {
      ...note,
      inStack: false,
      date: {
        ...note.date,
        removedFromQueue: currentDateTime,
      },
    };
    return updatedNote;
  };