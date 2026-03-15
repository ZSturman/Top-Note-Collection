import { NoteCardType } from "../types/noteCardType";

export async function addNoteCard(newNoteCard: NoteCardType): Promise<Response> {
    try {
        const res = await fetch("http://localhost:8000/note-cards", {
            method: "POST",
            body: JSON.stringify(newNoteCard),
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await res.json();
        return res; 
    } catch (error) {
        console.error("Error adding note card:", error);
        throw new Error("Failed to add note card");
    }
}
