import { SddT } from './sddT'

export type ProjectT = {
    id: string,
    title: string,
    date: {
        created: Date,
        updated: Date,
    },
    sdd: SddT,
    noteCards:string[],
    notes:string[],
    notebooks:string[]
}

export type NoteBookT = {
    id: string,
    title: string,
    date: {
        created: Date,
        updated: Date,
    },
    notes: string[],
    projects:string[]
}

export type NoteT = {
    id: string,
    date: {
        created: Date,
        updated: Date,
    },
    noteCards: string[],
    notebooks: string[],
    projects:string[]
}

export type NoteCardT = {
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
    }
    notes: string[],
    projects: string[]
}

