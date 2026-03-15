// databaseService.ts

import { NoteCardType } from "../types";

const API_ENDPOINT = "http://localhost:8000";

export const getNoteCards = async () => {
  const response = await fetch(`${API_ENDPOINT}/note-cards`);
  if (!response.ok) {
    throw new Error("Failed to fetch noteCards");
  }
  return await response.json();
};

export const onNoteCardsChange = (
  callback: (noteCards: NoteCardType[]) => void
) => {
  const pollInterval = setInterval(async () => {
    const noteCards = await getNoteCards();
    callback(noteCards);
  }, 5000); // Poll every 5 seconds

  return () => clearInterval(pollInterval);
};
