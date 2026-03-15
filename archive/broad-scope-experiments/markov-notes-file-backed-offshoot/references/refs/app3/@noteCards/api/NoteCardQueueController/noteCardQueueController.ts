/* import { NoteCardT } from "../../../../../types/data";
import { viewNoteCard } from "../NoteCardManager/noteCardController";

class NoteCardQueue {
  noteCards: NoteCardT[];
  inStack: NoteCardT[];
  displayed: NoteCardT[];
  notDisplayed: NoteCardT[];

  constructor() {
    this.noteCards = [];
    this.inStack = [];
    this.displayed = [];
    this.notDisplayed = [];

    (async () => {
      try {
        const data = await this.fetchInitialItems();
        this.noteCards = data;
        this.inStack = this.noteCards.filter((note) => note.inStack);
      } catch (error) {
        console.error(
          "Failed to fetch initial items, setting noteCards to an empty array",
          error
        );
        this.noteCards = [];
      }
    })();
  }

  fetchInitialItems = async (): Promise<NoteCardT[]> => {
    try {
      const response = await fetch("http://localhost:8000/note-cards");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data: NoteCardT[] = await response.json();
      data.sort((a, b) => new Date(a.date.removedFromQueue).getTime() - new Date(b.date.removedFromQueue).getTime());

      return data;
    } catch (error) {
      console.error("There was a problem with your fetch operation:", error);
      throw error;
    }
  };


  size() {
    return this.noteCards.length;
  }

  firstThree() {
    let firstThree = [];
    if (this.size() === 0) {
      console.log("No note cards in queue");
      return [];
    } else if (this.size() < 3) {
      console.log("Less than 3 note cards in queue");
      firstThree = this.inStack.slice(0, this.size());
      firstThree.forEach((noteCard) => {
        if (!noteCard.inQueue) {
          viewNoteCard(noteCard);
        }
      });
      return firstThree;
    } else {
      firstThree = this.inStack.slice(0, 3);
      firstThree.forEach((noteCard) => {
        if (!noteCard.inQueue) {
          viewNoteCard(noteCard);
        }
      });
      return firstThree;
    }
  }

  allTheRest() {
    if (this.size() === 0) {
      console.log("No note cards in queue");
      return [];
    } else if (this.size() < 3) {
      console.log("Less than 3 note cards in queue");
      return [];
    } else {
      return this.inStack.slice(3);
    }
  }

  nextItem(id: string) {
    const filtered = this.inStack.filter((note) => note.id === id);

    if (filtered.length === 0) {
      console.log("No other note cards to show");
    } else {
      this.displayed = filtered;
    }

    return this.displayed;
  }
}

export default NoteCardQueue;
 */