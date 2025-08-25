import UserAuth from "@/app/components/UI/UserAuth";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <nav className="flex bg-slate-600 text-red-700 p-3 justify-between  ">
        <ul className="flex flex-row gap-2 text-center justify-center ">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/services">Services</Link>
          </li>
          <li>
            <Link href="/posts">Posts</Link>
          </li>
        </ul>
        <UserAuth />
      </nav>
    </>
  );
}
