
function Navbar({ search, setSearch }) {
  return (
    <div className="flex items-center gap-4">
      <input
        type="text"
        placeholder="Search ideas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-full border border-gray-200 bg-white px-5 py-3 outline-none focus:border-red-400"
      />

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
        U
      </div>
    </div>
  );
}

export default Navbar;
