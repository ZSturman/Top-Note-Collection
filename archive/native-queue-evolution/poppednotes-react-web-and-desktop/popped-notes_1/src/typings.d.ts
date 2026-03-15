type PoppedNote = {
    id: string,
    content: string
    dateCreated: string
    dateUpdated: string
    tags: Tag[]
    categories: Category[]
    meantFor: MeantFor[]
    skipCount: number
    seeAgainInterval: number
    lastSeen: string
    seeNext: string
    inQueue: boolean
    settings: PoppedNotesSettings
}

type PoppedNotesSettings = {
    requiredToDoSomethingWith: boolean
    allowDelete: boolean
    allowSkip: boolean
    seeAgain: boolean
    notifyStrength: number
}

type Tag = {
    id: string
    name: string   
}

type Category = {
    id: string
    name: string
}

type MeantFor = {
    id: string
    name: string
}

type SortBy = "skipCount" | "dateCreated" | "dateUpdated"