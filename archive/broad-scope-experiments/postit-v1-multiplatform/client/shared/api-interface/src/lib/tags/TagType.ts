export type TTag = {
    id: string;
    name: string;
    created_at: Date;
    last_used_at: Date;
    user_id: string;
    verb: string;
    use_count: number;
}

export type TagActions = {
    getTags: () => Promise<TTag[]>;
    createTag: (tag: TTag) => Promise<TTag>;
    updateTag: (tag: TTag) => Promise<TTag>;
    deleteTag: (tag: TTag) => Promise<TTag>;
    selectTag: (tag: TTag) => Promise<TTag>;
}

export type TagState = {
    tags: TTag[];
    selectedTag: TTag | null;
}

export type TagContextType = {
    state: TagState;
    actions: TagActions;
}