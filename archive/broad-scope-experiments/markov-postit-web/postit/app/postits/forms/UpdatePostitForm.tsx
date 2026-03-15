"use client";
//import { useForm, SubmitHandler } from "react-hook-form"
import { useState } from "react";
import toast from "react-hot-toast";
import { PostitSchema, TServerPostit } from "@/lib/types";
import { updatePostit } from "../actions/server/updatePostit";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Tiptap from "@/components/Tiptap";
import { VscEdit } from "react-icons/vsc";

type UpdatePostitFormProps = {
  postit: TServerPostit;
  editable: boolean;
  setEditable: (editing: boolean) => void;
};

const UpdatePostitForm: React.FC<UpdatePostitFormProps> = ({
  postit,
  editable,
  setEditable,
}) => {
  const [postitContent, setPostitContent] = useState(postit.content);

  const form = useForm<z.infer<typeof PostitSchema>>({
    resolver: zodResolver(PostitSchema),
    mode: "onChange",
    defaultValues: {
      content: postitContent,
    },
  });

  const clientAction = async () => {
    const updatedPostit = {
      id: postit.id,
      content: postitContent,
      deleted: false,
      dateCreated: postit.dateCreated,
      dateUpdated: new Date(),
      skipCount: postit.skipCount,
    };
    const result = PostitSchema.safeParse(updatedPostit);

    if (!result.success) {
      let errorMessage = "";
      result.error.issues.forEach((issue) => {
        errorMessage =
          errorMessage + issue.path[0] + ": " + issue.message + ". " + "\n";
      });

      toast.error(errorMessage);
      return;
    }

    setEditable(false);

    const response = await updatePostit(result.data);
    if (response?.error) {
      toast.error(response.error);
      return;
    }
  };

  return (
    <>
      <Form {...form}>
        <form
          className="flex flex-row gap-3 flex-grow max-w-[900px] "
          action={clientAction}
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Tiptap
                    content={postitContent}
                    onChange={(content) => {
                      setPostitContent(content);
                      form.setValue("content", content);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {editable ? (
            <>
              <Button onClick={clientAction} variant={"default"}>
                {" "}
                Update{" "}
              </Button>
              <Button onClick={() => setEditable(false)} variant={"secondary"}>
                {" "}
                Cancel
              </Button>
            </>
          ) : (
            <button onClick={() => setEditable(!editable)}>
              <VscEdit />
            </button>
          )}
        </form>
      </Form>
    </>
  );
};

export default UpdatePostitForm;
