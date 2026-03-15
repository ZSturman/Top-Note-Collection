import { v4 as uuidv4 } from "uuid";
import { NoteCardInputs } from "../model/noteCardValidation";
import { NoteCardType } from "../types/noteCardType";


export async function prepareDataForDb(
  note: NoteCardInputs,
  existingNoteCard?: NoteCardType 
): Promise<NoteCardType> {
  const currentDateTime = new Date();

  if (existingNoteCard) {
    existingNoteCard.title = note.content.split('\n')[0].substring(0, 50);
    existingNoteCard.content = note.content; 
    existingNoteCard.date.updated = currentDateTime; 

    return existingNoteCard;
  } else {
    // Create a new note card if no existing note card is provided
    const newNote: NoteCardType = {
      id: uuidv4(), // Generate a new ID
      title: note.content.split('\n')[0].substring(0, 50),
      content: note.content,
      inQueue: false,
      inStack: true,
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
      // Initialize other fields as necessary
      notes: [],
      projects: [],
    };
    return newNote;
  }
};
