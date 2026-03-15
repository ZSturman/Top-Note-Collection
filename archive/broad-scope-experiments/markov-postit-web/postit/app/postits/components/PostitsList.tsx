"use client";
import PostitListItem from "./PostitListItem";
import { useContext } from "react"; 
import { PostitContext } from "@/context/postitContext"; 
// import { PostitItem } from "@/components/postitItem";
// import { postits as postitsTest } from "#site/content";



type PostitsListProps = {};

const PostitsList: React.FC<PostitsListProps> = () => {
  const { optimisticPostits, selectedPostit } = useContext(PostitContext);

  //   const displayedPostits = postitsTest;

  
  return (
    <>

    <ul className="">
      {optimisticPostits.map((postit) => (
        <li
          key={postit.id}
          className={`shadow-sm w-full border-t-2 border-slate-300 flex flex-row items-center justify-between m-1 p-1 gap-2 ${selectedPostit === postit ? "bg-slate-300" : "bg-slate-100"}`}
        >
          <PostitListItem postit={postit} />
        </li>
      ))}
    </ul>


{/* DESKTOP APP  */}
{/*           <div>
            {displayedPostits?.length > 0 ? (
              <ul className="flex flex-col">
                {displayedPostits.map((postit) => {
                  const { slug, date, title, description } = postit;
                  return (
                    <li key={slug}>
                      <PostitItem
                        slug={slug}
                        date={date}
                        title={title}
                        description={description}
                      />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p>No post-its found</p>
            )}
          </div>  */}
          </>
  );
};

export default PostitsList;
