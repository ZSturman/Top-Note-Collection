import { getNoteCardById, updateNoteCard } from "../api";
import { NoteCardType } from "../types";

export const skipNoteCard = async (noteCardId: string): Promise<NoteCardType> => {
  const currentDateTime = new Date();
  return getNoteCardById(noteCardId).then((noteCard) => {
    const updatedNoteCard = {
      ...noteCard,
      inQueue: false,
      date: {
        ...noteCard.date,
        removedFromQueue: currentDateTime,
      },
      count: {
        ...noteCard.count,
        timeInQueue:
          noteCard.count.timeInQueue +
          (new Date(currentDateTime).getTime() -
            new Date(noteCard.date.addedToQueue).getTime()),
        skip: noteCard.count.skip + 1,
        view: noteCard.count.view + 1,
      },
    }
    updateNoteCard(updatedNoteCard);
    return updatedNoteCard;
  });
};
 