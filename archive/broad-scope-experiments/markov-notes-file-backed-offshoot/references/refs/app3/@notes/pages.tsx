"use client";

import React, { useEffect, useState } from "react";
import { NoteT } from "@/types/data";
import { getData } from "./api/route";

const Notes = () => {
  const [notes, setNotes] = useState<NoteT[]>([]);

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getData();
      setNotes(data);
    };

    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Notes</h1>

      <div className="flex flex-row gap-1">
        {notes.map((note) => (
          <div key={note.id} className="bg-slate-200 text-black p-2 m-2 rounded-md">
            <h2>{note.noteCards[0]}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
