"use client";

import NoteListItem from "./NoteListItem";
import { useNoteList } from "../dataManager";

function NoteList() {
  const { noteList } = useNoteList();

  if (noteList.length === 0) {
    return <div>No note cards to display</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 m-4">
      {noteList.map((note, index) => (
        <NoteListItem key={note.id + index} note={note} />
      ))}
    </div>
  );
}


export default NoteList;
