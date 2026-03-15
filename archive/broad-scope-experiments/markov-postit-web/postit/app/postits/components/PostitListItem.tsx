"use client";
import { useContext, useState } from "react";
import { TServerPostit } from "@/lib/types";

import { MdOutlineSettingsBackupRestore } from "react-icons/md";
import { FaLink } from "react-icons/fa";
import { TfiTrash } from "react-icons/tfi";
import { clientActionHandleSkip } from "../actions/client/skipPostit";
import { clientActionHandleDelete } from "../actions/client/deletePostit";
import { PostitContext } from "@/context/postitContext";

type PostitListItemProps = {
  postit: TServerPostit;
};

const PostitListItem: React.FC<PostitListItemProps> = ({ postit }) => {
  const { setSelectedPostit } = useContext(PostitContext);
  const [skipCount, setSkipCount] = useState<number>(postit.skipCount);

  const handleSkip = async (postit: TServerPostit) => {
    clientActionHandleSkip(postit, skipCount, setSkipCount);
  };

  const handleDelete = async (postit: TServerPostit) => {
    clientActionHandleDelete(postit);
  };

  const handleClick = () => {
    setSelectedPostit(postit);
  };


  return (
    <>

        <div className="bg-slate-900 text-white rounded-md p-4">IMG</div>
        <div className="flex flex-col justify-start text-left flex-grow">
          <div className="text-lg font-semibold">
            <div className="flex flex-row justify-start gap-1">
              <button className="bg-transparent text-blue-500/50 hover:bg-blue-300 hover:text-slate-100 rounded-md p-1">
                <FaLink />
              </button>
              {postit.content}
            </div>
          </div>
          <div>{postit.content}</div>
        </div>

        <div className="flex flex-col text-right">
          <button onClick={() => postit.id && handleSkip(postit)}>
            <MdOutlineSettingsBackupRestore />
            {skipCount}
          </button>
          <button onClick={() => postit.id && handleDelete(postit)}>
            <TfiTrash />
          </button>
        </div>
        <button onClick={handleClick}>Select</button>

    </>
  );
};

export default PostitListItem;
