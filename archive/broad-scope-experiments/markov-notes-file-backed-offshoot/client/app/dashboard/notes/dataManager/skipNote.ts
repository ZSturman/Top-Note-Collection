import { getNoteById, updateNote } from "../api";
import { NoteType } from "../types";

export const skipNote = async (noteId: string): Promise<NoteType> => {
  const currentDateTime = new Date();
  return getNoteById(noteId).then((note) => {
    const updatedNote = {
      ...note,
      inQueue: false,
      date: {
        ...note.date,
        removedFromQueue: currentDateTime,
      },
      count: {
        ...note.count,
        timeInQueue:
          note.count.timeInQueue +
          (new Date(currentDateTime).getTime() -
            new Date(note.date.addedToQueue).getTime()),
        skip: note.count.skip + 1,
        view: note.count.view + 1,
      },
    }
    updateNote(updatedNote);
    return updatedNote;
  });
};
 