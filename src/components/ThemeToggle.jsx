import React from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

const ThemeToggle = ({ isDarkMode, setIsDarkMode }) => {
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        isDarkMode ? "bg-gray-700" : "bg-gray-200"
      }`}
      role="switch"
      aria-checked={isDarkMode}
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`pointer-events-none flex h-7 w-7 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out items-center justify-center ${
          isDarkMode ? "translate-x-6 bg-gray-800" : "translate-x-0"
        }`}
      >
        {isDarkMode ? (
          <MdDarkMode className="h-4 w-4 text-yellow-400" />
        ) : (
          <MdLightMode className="h-4 w-4 text-yellow-500" />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
