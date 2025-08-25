"use client";
import { logout } from "@/app/lib/actions/auth";
console.log("Loaded SignOut file"); // runs on import

export const SingOut = ({ user }: { user: any }) => {
  console.log("Hi");
  console.log(user);
  return (
    <>
      <div>
        <p>Welcome, {user?.name}</p>
      </div>
      <div>
        <button
          onClick={() => {
            logout();
          }}
          className="cursor-pointer py-2 px-4 bg-transparent border-[1px] border-slate-500 rounded-md"
        >
          Sign Out
        </button>
      </div>
    </>
  );
};
