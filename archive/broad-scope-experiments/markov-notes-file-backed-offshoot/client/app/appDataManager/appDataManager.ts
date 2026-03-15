import { NoteType } from "../dashboard/notes/types";

type OperationType = 'delete' | 'update';

interface Operation {
    type: OperationType;
    url: string;
    payload?: any; // Define a more specific type if possible
}

export class AppDataManager {
    private itemsToUpdate: Operation[];

    constructor() {
        this.itemsToUpdate = [];
    }

    queueDeleteNoteCard(noteCardId: string): void {
        this.itemsToUpdate.push({
            type: 'delete',
            url: `http://localhost:8000/note-cards/${noteCardId}`,
        });
    }

    queueUpdateNote(noteId: string, updatedData: NoteType): void { 
        this.itemsToUpdate.push({
            type: 'update',
            url: `http://localhost:8000/notes/${noteId}`,
            payload: updatedData,
        });
    }

    async executeBatchOperations(): Promise<void> {
        const operations = this.itemsToUpdate.map(operation => {
            if (operation.type === 'delete') {
                return fetch(operation.url, { method: 'DELETE' });
            } else if (operation.type === 'update') {
                return fetch(operation.url, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(operation.payload),
                });
            }
        });

        try {
            await Promise.all(operations);
            console.log('All operations completed successfully');
        } catch (error) {
            console.error('An error occurred during batch operations', error);

        }
        this.itemsToUpdate = [];
    }
}
