import { v4 as uuidv4 } from "uuid";
import { NoteInputs } from "../model/noteValidation"; // Ensure this is updated or matches your type definitions
import { NoteType, NoteUserInputType } from "../types";

export async function prepareDataForDb(
  note: NoteUserInputType,
  existingNote?: NoteType
): Promise<NoteType> {
  const currentDateTime = new Date();

  let hasChanged = false;

  if (existingNote) {
    // Assuming title and content are the primary fields of interest
    if (existingNote.title !== note.title) {
      existingNote.title = note.title;
      hasChanged = true;
    }

    // Logic to handle content updates goes here
    // For simplicity, assuming any change to content is a change to the note
    // A more sophisticated approach would compare actual content differences
    if (JSON.stringify(existingNote.content) !== JSON.stringify(note.content)) {
      existingNote.content = note.content;
      hasChanged = true;
    }

    if (hasChanged) {
      existingNote.date.updated = currentDateTime;
    }

    return existingNote;
  } else {
    // Create a new note if no existing note is provided
    const newNote: NoteType = {
      id: uuidv4(),
      title: note.title,
      inQueue: false,
      inStack: false,
      date: {
        created: currentDateTime,
        updated: currentDateTime,
        addedToQueue: currentDateTime,
        removedFromQueue: currentDateTime,
      },
      count: {
        skip: 0,
        view: 0,
        timeInQueue: 0,
      },
      content: note.content,
      noteCards: note.noteCards, // Assuming you handle this separately or within content
      notebooks: [],
      projects: [],
    };
    return newNote;
  }
}
