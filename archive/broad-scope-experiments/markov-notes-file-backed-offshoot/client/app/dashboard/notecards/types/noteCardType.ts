export type NoteCardType = {
    id: string,
    title: string,
    content: string,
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
    notes: string[],
    projects: string[]
}

