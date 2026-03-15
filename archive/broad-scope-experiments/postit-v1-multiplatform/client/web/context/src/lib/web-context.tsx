/* eslint-disable-next-line */
import { TTag, TagContextType } from "@client/shared/api-interface";
import { createContext, useContext, useState } from "react";

export const TagContext = createContext<TagContextType>({
  state: {
    tags: [],
    selectedTag: null,
  },
  actions: {
    getTags: async () => [],
    createTag: async (tag: TTag) => tag,
    updateTag: async (tag: TTag) => tag,
    deleteTag: async (tag: TTag) => tag,
    selectTag: async (tag: TTag) => tag,
  },
});

export const useTagContext = () => useContext(TagContext);

type TagProviderProps = {
  children: React.ReactNode;
};

export const TagProvider: React.FC<TagProviderProps> = ({ children }) => {
  const [tags, setTags] = useState<TTag[]>([]);
  const [selectedTag, setSelectedTag] = useState<TTag | null>(null);

  const getTags = async () => {
    return tags;
  };

  const createTag = async (tag: TTag) => {
    setTags([...tags, tag]);
    return tag;
  };

  const updateTag = async (tag: TTag) => {
    const updatedTags = tags.map((t) => (t.id === tag.id ? tag : t));
    setTags(updatedTags);
    return tag;
  };

  const deleteTag = async (tag: TTag) => {
    const updatedTags = tags.filter((t) => t.id !== tag.id);
    setTags(updatedTags);
    return tag;
  };

  const getTag = async (id: string) => {
    return tags.find((t) => t.id === id) || null;
  }

  const selectTag = async (tag: TTag) => {
    const clickedTag = await getTag(tag.id);
    setSelectedTag(clickedTag);
    return tag;
  }

  return (
    <TagContext.Provider
      value={{
        state: {
          tags,
          selectedTag,
        },
        actions: {
          getTags,
          createTag,
          updateTag,
          deleteTag,
          selectTag
        },
      }}
    >
      {children}
    </TagContext.Provider>
  );
};