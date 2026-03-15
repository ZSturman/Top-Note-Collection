import { prisma } from "@/lib/prisma";
import AddPostitForm from "./forms/AddPostitForm";
import PostitsList from "./components/PostitsList";
import { PostitContextProvider } from "@/context/postitContext";
import SelectedPostit from "./components/SelectedPostit";
import FilterAndSort from "./components/FilterAndSort";
import { sortPostits } from "@/lib/utils";

export default async function PostitPage() {
  let postits = await prisma.postit.findMany();
  const sortedPosts = sortPostits(
    postits.filter((postit) => postit.deleted === false)
  );


  return (
    <PostitContextProvider initialPostits={sortedPosts}>
      <div className="flex flex-col items-center justify-center">
        <div className="bg-blue-500 flex flex-col w-full items-center justify-center pt-10 pb-36 gap-5">
          <div className=" w-full  flex items-center justify-center">
            <h1 className="text-3xl font-bold text-white">Add Post-it</h1>
          </div>
          <div className=" w-full flex items-center justify-center">
            <AddPostitForm />
          </div>
        </div>

        <div className="flex flex-row bg-white shadow-md rounded-md w-full max-w-[1400px] -translate-y-20">
          <div className="py-3">
            <FilterAndSort postitsLength={postits.length} />

            <div className="my-3">
              <PostitsList />
              {/*  <p>lazy load post its</p> */}
            </div>
          </div>

          <div className="w-full flex flex-col">
            <div className="bg-emerald-200 w-full h-60 rounded-tr-md">
              <SelectedPostit />
            </div>
          </div>
        </div>
      </div>
    </PostitContextProvider>
  );
}



