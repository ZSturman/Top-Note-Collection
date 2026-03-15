"use client";

import React, { useState, FormEvent, ChangeEvent } from "react";
import { NoteCardUserInputType } from "../types";
import { addNoteCard } from "../api";
import { prepareDataForDb, validateForm } from "../dataManager";
import { RiArrowGoBackLine } from "react-icons/ri";
import { useRouter } from "next/navigation";

const NewNoteCard = () => {
  const [noteCard, setNoteCard] = useState<NoteCardUserInputType>({
    content: "",
  });

  const router = useRouter();

  const [errors, setErrors] = useState<
    {
      [K in keyof Omit<NoteCardUserInputType, "title">]?: string;
    } & { saveError?: string }
  >({});

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = e.target;
    const firstLine = value.split("\n")[0].substring(0, 50); // Extract first line and limit title to 50 characters
    setNoteCard({ content: value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Modify validation to not include title as it's derived from content
    const { isValid, errors: validationErrors } = validateForm({
      content: noteCard.content,
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const newNote = await prepareDataForDb(noteCard);
    const res = addNoteCard(newNote);
    if (await res) {
      setNoteCard({ content: "" });
      router.back()
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        saveError: "Error saving note",
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">New NoteCard</h1>
        <button
          onClick={() => router.back()}
          className="flex items-center text-sm text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
        >
          <RiArrowGoBackLine className="mr-2" /> Back
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          name="content"
          value={noteCard.content}
          onChange={handleChange}
          placeholder="Note"
          className="w-full min-h-[200px] bg-gray-100 text-gray-900 p-2 rounded"
        />
        {errors.content && <p className="text-red-500">{errors.content}</p>}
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
        {errors.saveError && <p className="text-red-500">{errors.saveError}</p>}
      </form>
    </div>
  );
};

export default NewNoteCard;
