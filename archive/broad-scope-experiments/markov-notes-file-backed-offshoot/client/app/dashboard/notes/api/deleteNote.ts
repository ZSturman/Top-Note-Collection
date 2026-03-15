import { NoteCardType } from "../../notecards/types";

export const deleteNote = async (noteId: string) => {
  try {
    // First, delete the note itself
    let response = await fetch(`http://localhost:8000/notes/${noteId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete the note");
    }

    // Then, find all noteCards that reference this note
    response = await fetch(`http://localhost:8000/note-cards`);
    if (!response.ok) {
      throw new Error("Failed to fetch note cards for updating");
    }
    const noteCards = await response.json();

    // Filter noteCards to find those that reference the deleted note
    const updatedNoteCards = noteCards.filter((card: NoteCardType) => card.notes.includes(noteId)).map((card: NoteCardType) => {
      // Remove the noteId from each noteCard's notes array
      return { ...card, notes: card.notes.filter((id:string) => id !== noteId) };
    });

    // Update each affected noteCard in the database
    for (const card of updatedNoteCards) {
      await fetch(`http://localhost:8000/note-cards/${card.id}`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(card),
      });
    }

    return response;
  } catch (error) {
    console.error("Error deleting note:", error);
    throw new Error("Error deleting note from the database");
  }
};
