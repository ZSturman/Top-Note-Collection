import { updateNote } from "../api";
import { NoteType } from "../types";

export const viewNote = async (note: NoteType): Promise<NoteType> => {
    const currentDateTime = new Date();
    const updatedNote = {
      ...note,
      inQueue: true,
      date: {
        ...note.date,
        addedToQueue: currentDateTime,
      },
      count: {
        ...note.count,
        view: note.count.view + 1,
      },
    };
    updateNote(updatedNote);
    return updatedNote;
  };