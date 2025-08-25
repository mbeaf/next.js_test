"use client";

import { useState } from "react";

export default function Theme() {
  const [theme, setTheme] = useState("light");
  const toggleThemeHandler = () => {
    setTheme((prev) => {
      if (prev === "light") return "dark";
      else {
        return "light";
      }
    });
  };

  return (
    <>
      <div className="p-20">
        <button
          className="hover:underline hover:cursor-pointer bg-slate-700 text-slate-100 rounded-md py-2 px-4"
          onClick={toggleThemeHandler}
        >
          {theme}
        </button>
      </div>
    </>
  );
}
