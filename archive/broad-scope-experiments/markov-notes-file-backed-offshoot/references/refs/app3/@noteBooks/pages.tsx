"use client";

import React, { useEffect, useState } from "react";
import { NoteBookT } from "@/types/data";
import { getData } from "./api/route";

const NoteBooks = () => {
  const [noteBooks, setNoteBooks] = useState<NoteBookT[]>([]);

  useEffect(() => {
    const fetchNoteBooks = async () => {
      const data = await getData();
      setNoteBooks(data);
    };

    fetchNoteBooks();
  }, []);

  return (
    <div>
      <h1>Note Books</h1>

      <div className="flex flex-row gap-1">
        {noteBooks.map((noteBook) => (
          <div key={noteBook.id} className="bg-slate-200 text-black p-2 m-2 rounded-md">
            <h2>{noteBook.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoteBooks;
