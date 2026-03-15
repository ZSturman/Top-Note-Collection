"use client";
import { addTag, deleteTag, fetchTags, updateTag } from "@client/shared/data-access"
import { TTag } from "@client/shared/api-interface";
import { createContext, useContext, useState, useEffect } from "react";
// use default-tags.json for the default values

// 1. Create the Type of the context
type TagContextType = {
  tags: TTag[];
  //setTags: (tags: TTag[]) => void;
  handleAddTag: () => void;
  handleDeleteTag: (id: string) => void;
  handleUpdateTag: (tag: TTag) => void;
};

// 2. Create the default values to be used in the context
const defaultValues: TagContextType = {
  tags: [],
  //setTags: () => {},
  handleAddTag: () => void {},
  handleDeleteTag: () => void {},
  handleUpdateTag: () => void {},
};

// 3. Create the context using the type from step 1 and the default values from step 2
const TagContext = createContext<TagContextType>(defaultValues);

// 4. Create the type for the provider
type TagProviderProps = {
  children: React.ReactNode;
};

// 5. Use the type from step 4 as the type for the provider. Add in the children prop
const TagProvider = ({ children }: TagProviderProps) => {
  const [tags, setTags] = useState<TTag[]>(defaultValues.tags);

  useEffect(() => {
    const fetchTagsFunction = async () => {
      const fetchedTags = await fetchTags();
      setTags(fetchedTags);
    };

    fetchTagsFunction();
  }, []);

  const handleAddTag = async () => {
    const newTag = await addTag();
    if (newTag) {
      setTags([...tags, newTag]);
    }
  };

  const handleDeleteTag = async (id: string) => {
    await deleteTag(id);
    setTags(tags.filter((tag) => tag.id !== id));
  };

  const handleUpdateTag = async (tag: TTag) => {
    const updatedTag = await updateTag(tag);
    if (updatedTag) {
      setTags(
        tags.map((existingTag) =>
          existingTag.id === tag.id ? updatedTag : tag
        )
      );
    }
  };

  return (
    <TagContext.Provider
      value={{ tags, handleAddTag, handleDeleteTag, handleUpdateTag }}
    >
      {children}
    </TagContext.Provider>
  );
};

// 6. Create a custom hook to access the context
const useTagContext = () => {
  const context = useContext(TagContext);
  if (!context) {
    throw new Error("useTagContext must be used within a TagProvider");
  }
  return context;
};

// 7. export the Provider and the custom hook
export { useTagContext, TagProvider };
