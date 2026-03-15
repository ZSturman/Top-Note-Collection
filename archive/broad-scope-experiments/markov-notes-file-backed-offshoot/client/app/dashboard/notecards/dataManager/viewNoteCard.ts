import { updateNoteCard } from "../api";
import { NoteCardType } from "../types";

export const viewNoteCard = async (noteCard: NoteCardType): Promise<NoteCardType> => {
    const currentDateTime = new Date();
    const updatedNoteCard = {
      ...noteCard,
      inQueue: true,
      date: {
        ...noteCard.date,
        addedToQueue: currentDateTime,
      },
      count: {
        ...noteCard.count,
        view: noteCard.count.view + 1,
      },
    };
    updateNoteCard(updatedNoteCard);
    return updatedNoteCard;
  };