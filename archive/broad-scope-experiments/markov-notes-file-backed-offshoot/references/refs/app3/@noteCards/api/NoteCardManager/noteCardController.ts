/* import { v4 as uuidv4 } from "uuid";
import { NoteCardT } from "../../../../../types/data";
import { NoteCardInputs, validationRules } from "./noteCardModel";

export const validateForm = (
  formData: NoteCardInputs
): { isValid: boolean; errors: { [K in keyof NoteCardInputs]?: string } } => {
  let errors: { [K in keyof NoteCardInputs]?: string } = {};
  Object.keys(validationRules).forEach((field) => {
    const key = field as keyof NoteCardInputs;
    const rules = validationRules[key];
    const fieldValue = formData[key];

    if (rules?.required?.value && !fieldValue) {
      errors[key] = rules.required.message;
    } else if (
      rules?.minLength?.value &&
      fieldValue.length < rules.minLength.value
    ) {
      errors[key] = rules.minLength.message;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

const NoteForDB = (note: NoteCardInputs): NoteCardT => {
  const currentDateTime = new Date();

  const newNote: NoteCardT = {
    id: uuidv4(),
    title: note.title,
    content: note.content,
    inQueue: false,
    inStack: true,
    date: {
      created: currentDateTime,
      updated: currentDateTime,
      addedToQueue: currentDateTime,
      removedFromQueue: currentDateTime,
    },
    count: {
      skip: 0,
      view: 0,
      timeInQueue: 0,
    },

    notes: [],
    projects: [],
  };
  return newNote;
};

export const saveNoteToDB = async (note: NoteCardInputs): Promise<void> => {
  const newNote = NoteForDB(note);
  try {
    const response = await fetch("http://localhost:8000/note-cards", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newNote),
    });

    if (!response.ok) {
      // If the server response is not ok, throw an error
      const errorData = await response.json(); // Assuming the server returns JSON with error details
      throw new Error(errorData.message || "Failed to save the note");
    }

    // Optionally, handle the response data, e.g., confirmation message, note ID, etc.
    const data = await response.json();
    console.log("Note saved successfully:", data);
  } catch (error) {
    console.error("Error saving note:", error);
    throw new Error("Error saving note to the database");
  }
};

export const updateNoteCard = async (noteCard: NoteCardT): Promise<void> => {
  try {
    const response = await fetch(
      `http://localhost:8000/note-cards/${noteCard.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(noteCard),
      }
    );

    if (!response.ok) {
      // If the server response is not ok, throw an error
      const errorData = await response.json(); // Assuming the server returns JSON with error details
      throw new Error(errorData.message || "Failed to update the note");
    }

    // Optionally, handle the response data, e.g., confirmation message, note ID, etc.
    const data = await response.json();
    console.log("Note updated successfully:", data);
  } catch (error) {
    console.error("Error updating note:", error);
    throw new Error("Error updating note in the database");
  }
};

export const removeFromStack = (noteCard: NoteCardT): NoteCardT => {
  const currentDateTime = new Date();
  const updatedNoteCard = {
    ...noteCard,
    inStack: false,
    date: {
      ...noteCard.date,
      removedFromQueue: currentDateTime,
    },
  };
  return updatedNoteCard;
};

export const temporarilyDeleteNoteCard = async (
  noteCard: NoteCardT
): Promise<void> => {
  const updatedCard = removeFromStack(noteCard);
  updateNoteCard(updatedCard);
};

export const permanentlyDeleteNoteCard = async (
  noteCard: NoteCardT
): Promise<void> => {
  try {
    const response = await fetch(
      `http://localhost:8000/note-cards/${noteCard.id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      // If the server response is not ok, throw an error
      const errorData = await response.json(); // Assuming the server returns JSON with error details
      throw new Error(errorData.message || "Failed to delete the note");
    }

    // Optionally, handle the response data, e.g., confirmation message, note ID, etc.
    const data = await response.json();
    console.log("Note deleted successfully:", data);
  } catch (error) {
    console.error("Error deleting note:", error);
    throw new Error("Error deleting note from the database");
  }
};

export const viewNoteCard = async (noteCard: NoteCardT): Promise<void> => {
  const currentDateTime = new Date();
  const updatedNoteCard = {
    ...noteCard,
    inQueue: true,
    date: {
      ...noteCard.date,
      addedToQueue: currentDateTime,
    },
    count: {
      ...noteCard.count,
      view: noteCard.count.view + 1,
    },
  };
  updateNoteCard(updatedNoteCard);
};

export const skipNoteCard = async (noteCard: NoteCardT): Promise<void> => {
  const currentDateTime = new Date();
  const updatedNoteCard = {
    ...noteCard,
    inQueue: false,
    date: {
      ...noteCard.date,
      removedFromQueue: currentDateTime,
    },
    count: {
      ...noteCard.count,
      timeInQueue:
        noteCard.count.timeInQueue +
        (new Date(currentDateTime).getTime() -
          new Date(noteCard.date.addedToQueue).getTime()),
      skip: noteCard.count.skip + 1,
    },
  };

  updateNoteCard(updatedNoteCard);
};
 */