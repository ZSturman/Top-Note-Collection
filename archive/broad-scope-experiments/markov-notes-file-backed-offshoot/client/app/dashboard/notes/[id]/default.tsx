"use client";

import React, { useState, useEffect } from "react";
import { NoteType } from "../types";
import NoteDetails from "../components/NoteDetails";

async function getNote(id: string): Promise<NoteType> {
  const res = await fetch(`http://localhost:8000/notes/${id}`);
  const data = await res.json();
  return data;
}

const DefaultNote = ({ params }: { params: { id: string } }) => {
  const [note, setNote] = useState<NoteType | null>(null);

  useEffect(() => {
    getNote(params.id).then(setNote);
  }, [params.id]);

  if (!note) {
    return <div>No Item Found</div>;
  }

  return (
    <div className="text-center flex flex-col justify-center items-center">
      <NoteDetails id={params.id} />
    </div>
  );
};

export default DefaultNote;
