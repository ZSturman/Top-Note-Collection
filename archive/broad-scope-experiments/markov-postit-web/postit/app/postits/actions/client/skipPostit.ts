import { PostitSchema, TServerPostit } from "@/lib/types";
import toast from "react-hot-toast";
import { incrementSkipCount } from "../server/skipPostit";

export const clientActionHandleSkip = async (
  postit: TServerPostit,
  skipcount: number,
  setSkipCount: React.Dispatch<React.SetStateAction<number>>
) => {
  const result = PostitSchema.safeParse(postit);
  if (!result.success) {
    let errorMessage = "";
    result.error.issues.forEach((issue) => {
      errorMessage =
        errorMessage + issue.path[0] + ": " + issue.message + ". " + "\n";
    });

    toast.error(errorMessage);
    return;
  }

  setSkipCount(skipcount + 1);

  const response = await incrementSkipCount(result.data);

  if (!response?.success) {
    toast.error(response.error || "Failed to skip postit");
  }
};
