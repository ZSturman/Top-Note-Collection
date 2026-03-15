"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { NoteType, ContentBlock, NoteUserInputType } from "../types";
import { addNote } from "../api";
import { prepareDataForDb, validateForm } from "../dataManager";
import { RiArrowGoBackLine } from "react-icons/ri";
import { NoteCardListProvider } from "../../notecards/dataManager";
import NoteCardDashboardForNote from "./NoteCardDashboardForNote";

const NewNote = () => {
  const [note, setNote] = useState<NoteUserInputType>({
    title: "Untitled Note",
    content: [], 
    noteCards: [],
  });
  const [noteText, setNoteText] = useState(""); // For textarea editing
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [addNoteCard, setAddNoteCard] = useState<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  const handleAddNoteCardToggle = () => {
    setAddNoteCard((prev) => !prev);
  };

  const handleContentChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setNoteText(e.target.value);
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setNote((prevNote) => ({
      ...prevNote,
      title: value,
    }));
  };

  const handleSelectNoteCard = (noteCardContent: string) => {
    const textArea = textareaRef.current;
    if (textArea) {
      const startPos = textArea.selectionStart || 0;
      const endPos = textArea.selectionEnd || 0;
      const textBefore = noteText.substring(0, startPos);
      const textAfter = noteText.substring(endPos, noteText.length);
      const insertText = ` ${noteCardContent} `;
  
      // Update the textarea value with the inserted NoteCard content
      const updatedText = `${textBefore}${insertText}${textAfter}`;
      setNoteText(updatedText);
  
      // Calculate the new cursor position
      const newCursorPos = startPos + insertText.length;
  
      // Use a setTimeout to ensure the textarea value is updated before setting the cursor position
      setTimeout(() => {
        textArea.focus(); // Bring focus to the textarea
        textArea.setSelectionRange(newCursorPos, newCursorPos); // Set the cursor position
      }, 0);
    }
  };
  

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Convert the text area content to structured content before validation and submission
    // This is a placeholder logic, you should implement parsing of noteText to structured content
    const structuredContent: ContentBlock[] =
      parseNoteTextToContentBlocks(noteText);

    // Perform validation and submission with structured content
    const noteToSubmit = { ...note, content: structuredContent };
    const validation = validateForm(noteToSubmit);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const preparedNote = await prepareDataForDb(noteToSubmit);

    const res = await addNote(preparedNote);
    if (res) {
      router.back(); // Navigate back on successful save
    } else {
      setErrors({ ...errors, saveError: "Error saving note" });
    }
  };

  // Function to parse textarea content to structured content blocks
  const parseNoteTextToContentBlocks = (text: string): ContentBlock[] => {
    // Implement parsing logic here
    // Placeholder: return an array with a single text block
    return [{ type: "text", content: text }];
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center text-sm text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
        >
          <RiArrowGoBackLine className="mr-2" /> Back
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          id="title"
          value={note.title}
          onChange={handleTitleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="button"
          onClick={handleAddNoteCardToggle}
          className="text-slate-900"
        >
          Add NoteCard
        </button>

        <textarea
          ref={textareaRef}
          value={noteText}
          onChange={handleContentChange}
          placeholder="Start typing your note here..."
          className="w-full h-32 p-2 border rounded"
        />

        {addNoteCard && (
          <NoteCardListProvider>
            <h1>Make sure the noteCard is not editable in the TextArea. Give options to edit it, but dont let it just be text there</h1>
            <NoteCardDashboardForNote onSelectNoteCard={handleSelectNoteCard} />
          </NoteCardListProvider>
        )}

        <div className="flex flex-row gap-2">
          <button
            onClick={() => router.back()}
            type="button"
            className="w-full h-12 bg-slate-500 text-white rounded hover:bg-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full h-12 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Submit
          </button>
        </div>
      </form>
      {errors.saveError && <p className="text-red-500">{errors.saveError}</p>}
    </div>
  );
};

export default NewNote;
