import { PostitSchema, TServerPostit } from "@/lib/types";
import toast from "react-hot-toast";
import { softDeletePostit } from "../server/deletePostit";

export const clientActionHandleDelete = async (postit: TServerPostit) => {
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

    const response = await softDeletePostit(result.data);

    if (response?.success) {
      toast.success("Postit deleted");
    } else {
      toast.error(response.error || "Failed to skip postit");
    }
  };
