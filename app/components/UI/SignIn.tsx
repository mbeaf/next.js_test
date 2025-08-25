"use client";
import { login } from "@/app/lib/actions/auth";

export const SignIn = function () {
  return (
    <button
      className="hover:underline cursor-pointer bg-slate-800 py-2 px-4 m-1 rounded-lg shadow-xl"
      onClick={() => {
        login();
      }}
    >
      Sign in
    </button>
  );
};
