import TagList from "../../components/Tags/TagList";
import { TagProvider } from "../../context/TagContext";

const page = () => {
  return (
    <>
      <TagProvider>
        <TagList />
      </TagProvider>
    </>
  );
};

export default page;
