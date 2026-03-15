"use client";
import { useContext, useRef, useState } from "react";
import { addPostit } from "../actions/server/addPostit";
import toast from "react-hot-toast";
import { PostitSchema } from "@/lib/types";
import { PostitContext } from "@/context/postitContext";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Tiptap from "@/components/Tiptap";

const AddPostitForm = () => {
  const [postitContent, setPostitContent] = useState("");
  const [clearNode, setClearNode] = useState(false);

  const { setOptimisticPostits } = useContext(PostitContext);

  const form = useForm<z.infer<typeof PostitSchema>>({
    resolver: zodResolver(PostitSchema),
    mode: "onChange",
    defaultValues: {
      content: postitContent,
    },
  });

  const clientAction = async () => {
    const newPostit = {
      content: postitContent
    };
    const result = PostitSchema.safeParse(newPostit);

    if (!result.success) {
      let errorMessage = "";
      result.error.issues.forEach((issue) => {
        errorMessage =
          errorMessage + issue.path[0] + ": " + issue.message + ". " + "\n";
      });

      toast.error(errorMessage);
      return;
    }

    const newOptimisticPostit = {
      ...result.data,
      id: Math.random(),
      skipCount: 0,
      dateSkipped: new Date(),
      dateCreated: new Date(),
      dateUpdated: new Date(),
      deleted: false,
      inQueue: false,
      timeInQueue: 0,
      dateDeleted: new Date(),
    };

    setOptimisticPostits(newOptimisticPostit);
    setClearNode(true);


    const response = await addPostit(result.data);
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
                    clearNode={clearNode}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button variant={"default"}> + </Button>
        </form>
      </Form>
    </>
  );
};

export default AddPostitForm;
