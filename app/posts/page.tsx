import { Suspense } from "react";
import Theme from "../../component/Theme";
import PostPage from "@/component/PostPage";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function ServicesPage() {
  const session = await auth();
  if (!session) redirect("/");
  // API key
  // 34f66a2e23be49dcb2580464785cd889
  // const res = await fetch(
  //   "https://newsapi.org/v2/everything?q=tesla&from=2025-07-09&sortBy=publishedAt&apiKey=34f66a2e23be49dcb2580464785cd889"
  // );

  // const res = await fetch("https://jsonplaceholder.typicode.com/posts",{'cache':'no-store'});

  return (
    <>
      <div className="container w-4/5 mx-auto rounded-md shadow-lg min-h-screen">
        <div>
          <Theme />
        </div>

        <h3>Welcome, {session.user?.name} !</h3>
        <h2>Post</h2>

        <hr />
        <div>
          <Suspense fallback="Loading...">
            <PostPage />
          </Suspense>
        </div>
      </div>
    </>
  );
}
