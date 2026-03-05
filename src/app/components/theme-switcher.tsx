import { useState } from "react";

export default function ThemeSwitcher() {
  const changeTheme = (theme: string) => {
    document.documentElement.className = theme;
  };

  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={() => changeTheme("theme-purple")}
        className="px-4 py-2 bg-purple-500 text-white rounded-lg"
      >
        Purple
      </button>

      <button
        onClick={() => changeTheme("theme-blue")}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Blue
      </button>

      <button
        onClick={() => changeTheme("theme-reading")}
        className="px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        Reading
      </button>
    </div>
  );
}
