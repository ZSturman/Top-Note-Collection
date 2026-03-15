"use client";

import NoteCardListItem from "./NoteCardListItem";
import { useNoteCardList } from "../dataManager";

function NoteCardList() {
  const { noteCardList } = useNoteCardList();

  if (noteCardList.length === 0) {
    return <div>No note cards to display</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 m-4">
      {noteCardList.map((noteCard) => (
        <NoteCardListItem key={noteCard.id} noteCard={noteCard} />
      ))}
    </div>
  );
}


export default NoteCardList;
