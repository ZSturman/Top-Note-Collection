"use client";

import React, { useEffect, useState } from "react";
import { NoteCardT } from "@/types/data";
import { getData } from "./api/route";
import NoteCardQueue from "@/refs/app3/@noteCards/components/NoteCardQueue";
import { NoteCardDetailsProvider } from "./context/context";
import NoteCardItem from "./components/NoteCardItem";

const NoteCards = () => {
  const [displayed, setDisplayed] = useState<NoteCardT[]>([]);
  const [notDisplayed, setNotDisplayed] = useState<NoteCardT[]>([]);

  const [isLoading, setIsLoading] = useState(true);
     

  if (isLoading) {
    return <p>Loading note cards...</p>;
  }

  useEffect(() => {
    const fetchNoteCards = async () => {
      const data = await getData();
      setNoteCards(data);
    };

    fetchNoteCards();
  }, []);

  return (
    <NoteCardDetailsProvider>
      <div className="flex flex-row gap-2 justify-evenly w-full p-3">
        {displayed.length > 0 ? (
          displayed.map((noteCard, index) => (
            <div key={index} className="flex-1 min-w-[10%] max-w-[50%]">
              <NoteCardItem noteCard={noteCard} handleSkip={handleSkip} />
            </div>
          ))
        ) : (
          <p>No note cards to display</p>
        )}
      </div>
    </NoteCardDetailsProvider>
  );
};

export default NoteCards;
