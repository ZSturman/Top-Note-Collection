export type ContentBlock = {
    type: 'text' | 'noteCard';
    content: string; // Text content or NoteCard ID
};


export type NoteType = {
    id: string,
    title: string,
    inQueue: boolean,
    inStack: boolean,
    count: {
        skip: number,
        view: number,
        timeInQueue: number,
    },
    date: {
        created: Date,
        updated: Date,
        addedToQueue: Date,
        removedFromQueue: Date,
    },
    content: ContentBlock[],
    noteCards: string[],
    notebooks: string[],
    projects: string[],
}

export type NoteUserInputType = {
    title: string,
    content: ContentBlock[],
    noteCards: string[],
}