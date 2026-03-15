"use client";

import React, { useEffect, useState } from "react";
import NoteCardItem from "./NoteCardItem";
import { NoteCardT } from "../../../../types/data";
import NoteCardQ from "../api/NoteCardQueueController/noteCardQueueController";
import { skipNoteCard, updateNoteCard } from "../api/NoteCardManager";

const NoteCardQueue = () => {
  const [displayed, setDisplayed] = useState<NoteCardT[]>([]);
  const [notDisplayed, setNotDisplayed] = useState<NoteCardT[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const noteCardQ = new NoteCardQ();
    const loadNoteCards = async () => {
      try {
        await noteCardQ.fetchInitialItems();
        
        setDisplayed(noteCardQ.firstThree());

        setNotDisplayed(noteCardQ.allTheRest());

        notDisplayed.forEach((noteCard) => {
          if (noteCard.inQueue === true) {
            noteCard.inQueue = false;
            updateNoteCard(noteCard);
          }
        });
      } catch (error) {
        console.error("Failed to load note cards", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNoteCards();
  }, []);

  const handleSkip = (id: string) => {
    // Create new arrays to avoid direct mutation
    let newDisplayed = [...displayed];
    let newNotDisplayed = [...notDisplayed];

    // Find the index of the card to skip
    const index = newDisplayed.findIndex((card) => card.id === id);

    // Move the skipped card to notDisplayed list
    const [removedCard] = newDisplayed.splice(index, 1);

    // Add the next card from notDisplayed to displayed, if available
    const nextCard = newNotDisplayed.shift();
    if (nextCard) {
      newDisplayed.push(nextCard);
    }

    // Update state with the new arrays
    setDisplayed(newDisplayed);
    setNotDisplayed(newNotDisplayed);

    skipNoteCard(removedCard);
  };

  if (isLoading) {
    return <p>Loading note cards...</p>;
  }

  return (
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
  );
};

export default NoteCardQueue;
