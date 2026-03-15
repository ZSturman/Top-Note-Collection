import { NoteType } from "../types";

export async function addNote(newNote: NoteType): Promise<Response> {
    try {
        const res = await fetch("http://localhost:8000/notes", {
            method: "POST",
            body: JSON.stringify(newNote),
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
