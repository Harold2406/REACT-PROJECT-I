import React, { useState } from "react";
import { IoMoon } from "react-icons/io5";

const DarkModeBtn = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem("dark-Mode");
    return stored ? (JSON.parse(stored) as boolean) : false;
  }); //whenever a function is passed as the initial value in a useState hook, that is called lazy initialization.

  if (darkMode) {
    document.body.classList.remove("light-mode");
  } else {
    document.body.classList.add("light-mode");
  }

  const handleThemeToggle = (_e: React.MouseEvent<HTMLDivElement>) => {
    document.body.classList.toggle("light-mode");
    setDarkMode((prev) => !prev);
    const islight = document.body.classList.contains("light-mode");
    localStorage.setItem("dark-Mode", JSON.stringify(!islight));
  };

  return (
    <div
      onClick={handleThemeToggle}
      className="flex items-center gap-2 cursor-pointer"
    >
      <IoMoon />
      <p className="font-semibold text-[16px]">
        {darkMode ? "Light Mode" : "Dark Mode"}
      </p>
    </div>
  );
};

export default DarkModeBtn;
