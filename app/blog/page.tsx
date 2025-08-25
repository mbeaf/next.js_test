import Link from "next/link";

const BlogPage = () => {
  // interface User {
  //   name: string;
  //   email: string;
  // }
  // const users: { name: string; email: string }[] = [
  //   {
  //     name: "ali",
  //     email: "ali@gmail.com",
  //   },
  //   {
  //     name: "mahdi",
  //     email: "mahdi@gmail.com",
  //   },
  // ];

  // class Person {
  //   constructor(public name: string, private age: number) {}

  //   greet() {
  //     console.log(`Hi ${this.name}`);
  //   }
  // }

  // function wrapInArray<T>(value: T): T[] {
  //   return [value];
  // }

  // const fixValue = (value: string | number) => {
  //   if (typeof value === "string") {
  //     return value.toUpperCase();
  //   } else {
  //     return value.toFixed(2);
  //   }
  // };

  const Posts = [
    {
      title: "Post-1",
      descripton: "This is post description 1",
    },
    {
      title: "Post-2",
      descripton: "This is post description 2",
    },
    {
      title: "Post-3",
      descripton: "This is post description 3",
    },
  ];
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-800 text-slate-200 rounded-2xl shodow-lg">
        <div>
          {Posts.map((item, key) => (
            <div key={key} className="flex flex-col ">
              <Link href={`/blog/${item.title}`}>
                <h2>{item.title}</h2>
              </Link>
              <p>{item.descripton}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default BlogPage;
