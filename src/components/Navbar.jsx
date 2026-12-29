import { Moon, Sun } from "lucide-react";

function Navbar({ search, setSearch, theme, toggleTheme }) {
  return (
    <div className="flex items-center gap-4">
      <input
        type="text"
        placeholder="Search ideas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-full border border-gray-200 bg-white px-5 py-3 outline-none focus:border-red-400"
      />

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-100"
      >
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
        K
      </div>
    </div>
  );
}

export default Navbar;
