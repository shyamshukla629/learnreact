import { useState } from "react";

function Theme() {

  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.remove("dark");
      setDarkMode(false);
    } else {
      html.classList.add("dark");
      setDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="bg-gray-900 dark:bg-yellow-400 text-white dark:text-black px-4 py-2 rounded-lg"
    >
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default Theme;