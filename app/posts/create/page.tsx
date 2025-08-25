import { auth } from "@/auth";
import { redirect } from "next/navigation";

async function handleSubmit(formData: FormData) {
  "use server";

  const session = await auth();

  const name = formData.get("name") as string;
  const age = formData.get("age");
  console.log(age);
  console.log(name);
}

export default async function CreatePost() {
  const session = await auth();
  if (!session) redirect("/");
  return (
    <div>
      <h2>Create Post</h2>
      <div className="p-10">
        <form action={handleSubmit}>
          <div className="flex flex-col justify-start items-start text-start">
            <input
              type="text"
              name="name"
              className="w-80"
              placeholder="Enter title"
            />
            <input
              type="number"
              name="age"
              className="w-80"
              placeholder="Enter age"
            />
            <button type="submit" className="hover:cursor-pointer">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
