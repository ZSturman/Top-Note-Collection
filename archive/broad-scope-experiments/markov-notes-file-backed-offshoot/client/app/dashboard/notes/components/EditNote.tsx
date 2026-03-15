"use client";

import React, { useEffect, useState, FormEvent, ChangeEvent } from "react";
import { NoteUserInputType, NoteType } from "../types";
import { updateNote, getNoteById } from "../api";
import { prepareDataForDb, validateForm } from "../dataManager";
import { NoteCardType } from "../../notecards/types";
import { getNoteCardById, updateNoteCard } from "../../notecards/api";
import NoteCardForNote from "../../notecards/components/NoteCardForNote";
import { useSearchParams } from "next/navigation";
import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import { useRouter } from "next/navigation";

import RemoveFromStackModal from "../../notecards/components/RemoveFromStackModal";

interface EditNoteProps {
  id: string;
}

type alertType = {
  visible: boolean;
  type: "addingDuplicateNoteCard" | null;
  message: string;
};

const EditNote: React.FC<EditNoteProps> = ({ id }) => {
  const [note, setNote] = useState<NoteType | null>(null);
  const [noteCards, setNoteCards] = useState<NoteCardType[]>([]);
  const [appending, setAppending] = useState<boolean>(false);
  const [draggingId, setDraggingId] = useState<string>("_");
  const [removeFromStack, setRemoveFromStack] = useState<boolean>(false);
  const [draggingNoteCard] = useState<NoteCardType | null>(null);
  const [noteCardDealtWith, setNoteCardDealtWith] = useState<boolean>(false);
  const [warningMessage, setWarningMessage] = useState<alertType>({
    visible: false,
    type: null,
    message: "",
  });

  const router = useRouter();

  const [errors, setErrors] = useState<{
    content?: string;
    saveError?: string;
  }>({});
  const searchParams = useSearchParams();

  useEffect(() => {
    const search = searchParams.get("dragging");
    setAppending(searchParams.has("dragging"));
    if (search) {
      try {
        const searchObject = JSON.parse(search);
        setDraggingId(searchObject?.id);
      } catch (error) {
        console.error("Error parsing search parameter:", error);
      }
    }

    const loadNoteDetails = async () => {
      const details = await getNoteById(id);
      if (details && Array.isArray(details.noteCards)) {
        const cards = await Promise.all(
          details.noteCards.map(
            async (cardId: string) => await getNoteCardById(cardId)
          )
        );
        setNoteCards(cards);
      }
      setNote(details);
    };
    loadNoteDetails();
  }, [id, searchParams, draggingId]);

  useEffect(() => {
    if (!note) {
      return;
    }

    note.noteCards.find((cardId) => {
      if (cardId === draggingId) {
        setWarningMessage({
          visible: true,
          type: "addingDuplicateNoteCard",
          message:
            "This note already contains the note card you are trying to add.",
        });
      }
    });
  }, [note, draggingId]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!note) return;

    const userInput: NoteUserInputType = {
      title: note.title,
      content: note.content,
      noteCards: noteCards.map((card) => card.id),
    };

    const { isValid, errors: validationErrors } = validateForm(userInput);

    if (!isValid) {
      setErrors(validationErrors as { content?: string; saveError?: string });
      return;
    }

    // This will trigger the modal to open and wait for the user to handle it.
    setRemoveFromStack(true);
  };

  // Step 2: Use useEffect to watch for noteCardDealtWith and continue submission.
  useEffect(() => {
    const continueSubmission = async () => {
      if (!note) return;

      if (noteCardDealtWith) {
        const userInput: NoteUserInputType = {
          title: note.title,
          content: note.content,
          noteCards: note.noteCards,
        };

        // Logic that was supposed to happen after the modal's confirmation
        const noteCardIds = noteCards.map((card) => card.id);
        const updatedNote: NoteType = { ...note, noteCards: noteCardIds };
        const preparedNote = await prepareDataForDb(userInput, updatedNote);
        const res = await updateNote(preparedNote);

        if (res.ok) {
          if (
            draggingNoteCard &&
            warningMessage.type !== "addingDuplicateNoteCard"
          ) {
            const noteCardToUpdate: NoteCardType = {
              ...draggingNoteCard,
              notes: [...draggingNoteCard.notes, note.id],
            };
            const noteCardRes = await updateNoteCard(noteCardToUpdate);
          }

          router.back();
        } else {
          setErrors((prevErrors) => ({
            ...prevErrors,
            saveError: "Error updating note",
          }));
        }
      }
    };

    continueSubmission();
  }, [noteCardDealtWith]); // This effect runs whenever noteCardDealtWith changes.

  const handleNoteChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (note) {
      setNote({ ...note, title: value });
    }
  };

  // Function to move a note card up
  const moveCardUp = (index: number) => {
    if (index === 0) return; // Cannot move the first item up
    const newNoteCards = [...noteCards];
    [newNoteCards[index - 1], newNoteCards[index]] = [
      newNoteCards[index],
      newNoteCards[index - 1],
    ];
    setNoteCards(newNoteCards);
  };

  // Function to move a note card down
  const moveCardDown = (index: number) => {
    if (index === noteCards.length - 1) return; // Cannot move the last item down
    const newNoteCards = [...noteCards];
    [newNoteCards[index], newNoteCards[index + 1]] = [
      newNoteCards[index + 1],
      newNoteCards[index],
    ];
    setNoteCards(newNoteCards);
  };

  const handleDrop = async (index: number) => {
    const noteCardToAdd = await getNoteCardById(draggingId);

    // Ensure noteCardToAdd is not null before proceeding.
    if (!noteCardToAdd) {
      console.error("Error fetching note card");
      return;
    }

    // Update the state only if draggingNoteCard is not null.
    setNoteCards((currentNoteCards) => {
      // It's safe to spread draggingNoteCard since we checked it's not null above.
      let newNoteCards = [
        ...currentNoteCards.slice(0, index),
        noteCardToAdd, // Use noteCardToAdd directly since we know it's not null here.
        ...currentNoteCards.slice(index),
      ];

      // Filter out any null values just to be extra safe, though there should not be any at this point.
      return newNoteCards.filter((card): card is NoteCardType => card !== null);
    });

    setAppending(false);
  };

  if (!note) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg m-5">
      {removeFromStack && (
        <RemoveFromStackModal
          id={draggingId}
          setNoteCardDealtWith={setNoteCardDealtWith}
          noteId={id}
        />
      )}

      {warningMessage.visible && (
        <p className="text-red-500 w-full text-center">
          {warningMessage.message}
        </p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
        <div className="flex flex-row justify-between items-center w-full ">
          <div className="pl-5">
            <input
              id="title"
              value={note.title || ""}
              onChange={handleNoteChange}
              className="text-xl text-left cursor-text px-3 py-1"
            />
          </div>

          <div className="flex flex-row gap-2 p-2">
            <button
              onClick={() => router.back()}
              type="button"
              className="p-2 bg-slate-500 text-white rounded hover:bg-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Done
            </button>
          </div>
        </div>

        <div className="flex justify-between flex-col">
          {appending && (
            <div className="group">
              <div className="rounded-md border-dashed border-2 border-opacity-20 border-slate-500  visible group-hover:invisible group-hover:p-0"></div>
              <button
                className="border-slate-900 p-0 w-full group-hover:bg-slate-100 group-hover:p-4 invisible group-hover:visible group-hover:border-slate-900 text-opacity-50 group-hover:border-dotted-2 group-hover:cursor-pointer group-hover:animate-pulse group-hover:border-dashed group-hover:border-2 group-hover:border-opacity-30 rounded-md group-hover:shadow-xl text-sm"
                onClick={() => handleDrop(0)}
                type="button"
              >
                <i>Place Here</i>
              </button>
            </div>
          )}

          {noteCards.map((noteCard, index) => (
            <div key={noteCard.id + index}>
              {appending ? (
                <>
                  <div className="px-1">
                    <NoteCardForNote id={noteCard.id} />
                  </div>

                  <div className="group">
                    <div className="rounded-md border-dashed border-2 border-opacity-20 border-slate-500 visible group-hover:invisible group-hover:p-0"></div>
                    <button
                      className="border-slate-900 p-0 w-full group-hover:bg-slate-100 group-hover:p-4 invisible group-hover:visible group-hover:border-slate-900 text-opacity-50 group-hover:border-dotted-2 group-hover:cursor-pointer group-hover:animate-pulse group-hover:border-dashed group-hover:border-2 group-hover:border-opacity-30 rounded-md group-hover:shadow-xl text-sm"
                      onClick={() => handleDrop(index + 1)}
                      type="button"
                    >
                      <i>Place Here</i>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-row">
                  <div className="flex flex-col items-center justify-center">
                    <button
                      type="button"
                      onClick={() => moveCardUp(index)}
                      disabled={index === 0}
                      className="text-2xl opacity-70 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed"
                    >
                      <FaCaretUp />
                    </button>

                    <button
                      type="button"
                      onClick={() => moveCardDown(index)}
                      disabled={index === noteCards.length - 1}
                      className="text-2xl opacity-70 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed"
                    >
                      <FaCaretDown />
                    </button>
                  </div>

                  <div className="bg-slate-300 rounded-md w-full items-center flex p-3 m-1">
                    <NoteCardForNote id={noteCard.id} />
                  </div>
                </div>
              )}
            </div>
          ))}

          {errors.content && <p className="text-red-500">{errors.content}</p>}
          {errors.saveError && (
            <p className="text-red-500">{errors.saveError}</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default EditNote;
