export type SddType = {
    id: string,
    date: {
        created: Date,
        updated: Date,
    }
}

export type ProjectType = {
    id: string,
    title: string,
    date: {
        created: Date,
        updated: Date,
    },
    sdd: SddType,
    noteCards:string[],
    notes:string[],
    notebooks:string[]
}
