"use client";
import React, { useEffect, useState, FormEvent, ChangeEvent } from "react";
import { NoteCardUserInputType, NoteCardType } from "../types";
import { updateNoteCard, getNoteCardById } from "../api";
import { prepareDataForDb, validateForm } from "../dataManager";
import { useRouter } from "next/navigation";
import { RiArrowGoBackLine } from "react-icons/ri";

interface EditNoteCardProps {
  id: string;
}

const EditNoteCard: React.FC<EditNoteCardProps> = ({ id }) => {
  const [noteCard, setNoteCard] = useState<NoteCardType | null>(null);

  const router = useRouter();

  const [errors, setErrors] = useState<
    {
      content?: string;
    } & { saveError?: string }
  >({});

  useEffect(() => {
    const loadNoteCardDetails = async () => {
      const details = await getNoteCardById(id);
      if (details) {
        setNoteCard(details);
      }
    };

    loadNoteCardDetails();
  }, [id]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = e.target;
    // Ensuring we update the content of the existing noteCard object
    if (noteCard) {
      setNoteCard({ ...noteCard, content: value });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!noteCard) return; // Early return if noteCard is not loaded

    // Validate form with the updated noteCard content
    const userInput: NoteCardUserInputType = { content: noteCard.content };
    const { isValid, errors: validationErrors } = validateForm(userInput);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const updatedNote = await prepareDataForDb(userInput, noteCard);
    const res = await updateNoteCard(updatedNote);
    if (res.ok) {
      router.back();
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        saveError: "Error updating note",
      }));
    }
  };


  if (!noteCard) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-end items-center mb-6">
        <button
          onClick={()=>router.back()}
          className="flex items-center text-sm text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
        >
          <RiArrowGoBackLine className="mr-2" /> Back
        </button>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          name="content"
          value={noteCard.content || ""}
          onChange={handleChange}
          placeholder="Note"
          className="w-full min-h-[200px] bg-gray-100 text-gray-900 p-2 rounded"
        />
        {errors.content && <p className="text-red-500">{errors.content}</p>}
        <div className="flex flex-row gap-2">
          <button
            onClick={()=>router.back()}
            type="button"
            className="w-full h-12 bg-slate-500 text-white rounded hover:bg-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full h-12 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Update
          </button>
        </div>
        {errors.saveError && <p className="text-red-500">{errors.saveError}</p>}
      </form>
    </div>
  );
};

export default EditNoteCard;
