import { NoteType } from "../../notes/types";

export const deleteNoteCard = async (noteCardId: string) => {
  try {
    // First, delete the noteCard itself
    let response = await fetch(`http://localhost:8000/note-cards/${noteCardId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete the note card");
    }

    // Then, find all notes that reference this noteCard
    response = await fetch(`http://localhost:8000/notes`);
    if (!response.ok) {
      throw new Error("Failed to fetch notes for updating");
    }
    const notes = await response.json();

    // Filter notes to find those that reference the deleted noteCard
    const updatedNotes = notes.filter((note: NoteType) => note.noteCards.includes(noteCardId)).map((note: NoteType) => {
      // Remove the noteCardId from each note's noteCards array
      return { ...note, noteCards: note.noteCards.filter((id) => id !== noteCardId) };
    });

    // Update each affected note in the database
    for (const note of updatedNotes) {
      await fetch(`http://localhost:8000/notes/${note.id}`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(note),
      });
    }

    return response;
  } catch (error) {
    console.error("Error deleting note card:", error);
    throw new Error("Error deleting note card from the database");
  }
};
