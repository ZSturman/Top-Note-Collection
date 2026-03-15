import { NoteType } from "../types";

export const getNoteById = async (id: string): Promise<NoteType> => {
    try {
      // Await the fetch call to complete and get the response
      const response = await fetch(`http://localhost:8000/notes/${id}`);
  
      // Check if the response was successful (status in the range 200-299)
      if (!response.ok) {
        // Throw an error with the status text, which could be handled by the caller
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
  
      // Assuming the server response is JSON, parse it and return
      const data = await response.json();
      return data;
    } catch (error) {
      // Log the error to the console for debugging
      console.error("Error finding note card:", error);
      // Re-throw the error to be handled by the caller
      throw new Error("Error finding note card in the database");
    }
  };