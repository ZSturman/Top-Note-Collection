"use client";

import NoteListItem from "./NoteListItem";
import { useNoteList } from "../dataManager";

function NoteQueue() {
  const { noteQueue } = useNoteList();

  if (noteQueue.length === 0) {
    return <div>No note cards to display</div>;
  }

  return (
    <div className="flex flex-row gap-2 justify-center m-2">
      {noteQueue.map((note) => (
        <NoteListItem key={note.id} note={note} />
      ))}
    </div>
  );
}

export default NoteQueue;
