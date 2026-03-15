"use client";

import React, { useState, useEffect } from "react";
import NoteCardListItemToolbar from "../components/NoteCardListItemToolbar";
import { NoteCardType } from "../types/noteCardType";
import NoteCardDetails from "../components/NoteCardDetails";

async function getNotecard(id: string): Promise<NoteCardType> {
  const res = await fetch(`http://localhost:8000/note-cards/${id}`);
  const data = await res.json();
  return data;
}

const DefaultNotecard = ({ params }: { params: { id: string } }) => {
  const [noteCard, setNoteCard] = useState<NoteCardType | null>(null);

  useEffect(() => {
    getNotecard(params.id).then(setNoteCard);
  }, [params.id]);

  if (!noteCard) {
    return <div>No Item Found</div>;
  }

  return (
    <div className="text-center flex flex-col justify-center items-center">
      <NoteCardDetails id={params.id} />
    </div>
  );
};

export default DefaultNotecard;
