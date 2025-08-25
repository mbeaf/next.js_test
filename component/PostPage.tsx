export async function getPost() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function PostPage() {
  const posts = await getPost();

  return (
    <>
      <div className="flex flex-col">
        {posts.map((item: any) => (
          <div key={item.id} className="py-4 border-b-[1px] border-slate-400">
            <h2>{item?.title}</h2>
          </div>
        ))}
      </div>
    </>
  );
}
