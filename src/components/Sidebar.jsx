
function Sidebar() {
  return (
    <aside className="hidden md:flex w-56 flex-col border-r border-gray-200 bg-white p-6">
      <h1 className="text-2xl font-bold text-red-600">
        Pinterest
      </h1>

      <nav className="mt-10 space-y-3">
        <a className="block rounded-xl bg-gray-100 p-3 font-semibold">
          Home
        </a>

        <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
          Explore
        </a>

        <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
          Saved
        </a>

        <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
          Settings
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;
