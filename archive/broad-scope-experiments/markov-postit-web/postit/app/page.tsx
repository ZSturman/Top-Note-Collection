import { prisma } from "@/lib/prisma";
import { sortPostits } from "@/lib/utils";
import AddPostitForm from "./postits/forms/AddPostitForm";

export default async function Home() {
  let postits = await prisma.postit.findMany();
  const sortedPosts = sortPostits(
    postits.filter((postit) => postit.deleted === false)
  );
  const deletedPosts = sortPostits(
    postits.filter((postit) => postit.deleted === true)
  );


  return (
    <div className="flex flex-col">
      {/* Postits */}
      <div className="flex flex-col bg-slate-200 ">
        {/* Add new postit */}
        <div className=" w-full flex items-center justify-center p-5">
            <AddPostitForm />
          </div>

        <div className="bg-emerald-100 p-5 ">
          {/* post-it lists */}
          <div className="flex flex-row justify-between ">
            {/* All */}
            <div className="flex flex-col bg-slate-400 w-full h-full items-center gap-2 p-2">
              {postits.map((postit) => (
                <div key={postit.id} className="bg-slate-900 text-white rounded-md p-4">
                  {postit.content}
                  </div>
              ))}
            </div>

            <div className="flex flex-col bg-slate-600 w-full h-full items-center gap-2 p-2">
              {deletedPosts.map((postit) => (
                <div key={postit.id} className="bg-slate-900 text-white rounded-md p-4">
                  {postit.content}
                  </div>
              ))}
            </div>

            <div className="flex flex-col bg-slate-500 w-full h-full items-center gap-2 p-2">
              {sortedPosts.map((postit) => (
                <div key={postit.id} className="bg-slate-900 text-white rounded-md p-4">
                  {postit.content}
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sheets */}
      <div className="flex flex-col">
        {/* Add new sheet */}
        <div className="">Add new sheet</div>

        <div>
          {/* post-it lists */}
          <div className="flex flex-row">
            {/* All */}
            <div className="flex flex-col">All sheets</div>

            <div className="flex flex-col">deleted sheets</div>

            <div className="flex flex-col">No symlink</div>
          </div>
        </div>
      </div>
    </div>
  );
}
