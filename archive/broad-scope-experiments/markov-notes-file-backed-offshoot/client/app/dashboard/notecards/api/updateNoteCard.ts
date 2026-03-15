import { NoteCardType } from "../types";

export const updateNoteCard = async (noteCard: NoteCardType): Promise<Response> => {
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
      // Check if the response is in JSON format
      const contentType = response.headers.get("Content-Type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        const errorData = await response.json(); // Safe to parse as JSON
        throw new Error(`Request failed with status ${response.status}: ${errorData.message}`);
      } else {
        // Handle non-JSON responses, such as plain text
        const errorText = await response.text();
        throw new Error(`Request failed with status ${response.status}: ${errorText}`);
      }
    }

    const data = await response.json();
    console.log("Note updated successfully:", data);
    return response;
  } catch (error) {
    console.error("Error updating note:", error);
    throw error; // Rethrow the error to be handled by the caller
  }
};
