import { postTask } from "../lib/tasks";
import { revalidatePath } from "next/cache";
export const createATask = async (formData) => {
  "use server";

  //   const title = formData.get("title");
  //   console.log("Here show the name data", title);
  //   const description = formData.get("description");
  //   console.log("here also show the description", description);
  //   const priority = formData.get("priority");
  //   console.log("here show the priority data", priority);
  //   const status = formData.get("status");
  //   console.log("here show the ststus data", status);
  //   const assignedTo = formData.get("assignedTo");
  //   console.log("here show the assignedTo data", assignedTo);
  const newTask = Object.fromEntries(formData.entries());
  console.log("Here show the all form data", newTask);
  const res = await postTask(newTask);
  if (res.ok) {
    revalidatePath("/tasks");
  }
  return res;
};
