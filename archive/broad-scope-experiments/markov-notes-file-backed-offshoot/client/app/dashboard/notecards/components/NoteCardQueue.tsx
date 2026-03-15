"use client";

import NoteCardListItem from "./NoteCardListItem";
import { useNoteCardList } from "../dataManager";

function NoteCardQueue() {
  const { noteCardQueue, justAdded } = useNoteCardList();

  if (noteCardQueue.length === 0) {
    return <div>No note cards to display</div>;
  }

  if (justAdded && noteCardQueue.length >= 3) {
    noteCardQueue.pop();
  }

  return (
    <div className="flex flex-row gap-2 justify-center m-2">
      {justAdded && <NoteCardListItem noteCard={justAdded} />}
      {noteCardQueue.map((noteCard) => (
        <NoteCardListItem key={noteCard.id} noteCard={noteCard} />
      ))}
    </div>
  );
}

export default NoteCardQueue;
