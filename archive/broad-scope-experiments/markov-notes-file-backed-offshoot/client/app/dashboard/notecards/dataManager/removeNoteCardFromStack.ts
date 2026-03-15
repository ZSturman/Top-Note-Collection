import { NoteCardType } from "../types";

export const removeNoteCardFromStack = (noteCard: NoteCardType): NoteCardType => {
    const currentDateTime = new Date();
    const updatedNoteCard = {
      ...noteCard,
      inStack: false,
      date: {
        ...noteCard.date,
        removedFromQueue: currentDateTime,
      },
    };
    return updatedNoteCard;
  };