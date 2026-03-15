import { updateNoteCard, deleteNoteCard } from "../api";
import { NoteCardType } from "../types";

export const deleteManager = async (noteCard: NoteCardType): Promise<NoteCardType> => {


    // TODO: Update to use DB cascading removal
    if (noteCard.notes.length > 0) {
        // for each id in notes array
        // find that note, remove the notecard id from the notecards, save the notecard
    }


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