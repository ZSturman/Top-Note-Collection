/* "use client"

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { NoteCard } from "../api/NoteCardManager/noteCardModel"
import { validateForm, saveNoteToDB } from "../api/NoteCardManager"

const CreateNoteCard = () => {
  const [note, setNote] = useState<NoteCard>({ title: "", content: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNote(prevNote => ({ ...prevNote, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateForm(note);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    try {
      await saveNoteToDB(note);
      setNote({ title: "", content: "" });
      setErrors({});
      // Handle success (e.g., show success message)
    } catch (error: any) {
      setErrors({ saveError: error.message });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-1 w-96 bg-slate-200 p-1"
    >
      <input
        type="text"
        name="title"
        value={note.title}
        onChange={handleChange}
        placeholder="Title"
        className="w-full h-12 bg-slate-800 text-slate-100 text-center p-1"
      />
      {errors.title && <p className="text-red-500">{errors.title}</p>}
      <textarea
        name="content"
        value={note.content}
        onChange={handleChange}
        placeholder="Note"
        className="w-full h-48 bg-slate-800 text-slate-100 p-1"
      />
      {errors.content && <p className="text-red-500">{errors.content}</p>}
      <button type="submit" className="w-full h-12 bg-slate-800 text-slate-100">
        Submit
      </button>

      {errors.saveError && <p className="text-red-500">{errors.saveError}</p>}
    </form>
  );
};

export default CreateNoteCard;
 */