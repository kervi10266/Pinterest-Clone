
// function Sidebar() {
//   return (
//     <aside className="hidden md:flex w-56 flex-col border-r border-gray-200 bg-white p-6">
//       <h1 className="text-2xl font-bold text-red-600">
//         Pinterest
//       </h1>

//       <nav className="mt-10 space-y-3">
//         <a className="block rounded-xl bg-gray-100 p-3 font-semibold">
//           Home
//         </a>

//         <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
//           Explore
//         </a>

//         <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
//           Saved
//         </a>

//         <a className="block rounded-xl p-3 text-gray-600 hover:bg-gray-100">
//           Settings
//         </a>
//       </nav>
//     </aside>
//   );
// }

// export default Sidebar;


import { Home, Compass, Bookmark, Settings } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Saved", href: "/saved", icon: Bookmark },
  { label: "Settings", href: "/settings", icon: Settings },
];

function NavItem({ item, isActive, onNavigate }) {
  const { label, href, icon: Icon } = item;

  const handleClick = (e) => {
    // Keep normal browser behaviour for new-tab clicks
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-current={isActive ? "page" : undefined}
      className={`flex flex-1 flex-col items-center gap-1 rounded-xl p-2 text-xs transition-colors
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500
        md:flex-none md:flex-row md:gap-3 md:p-3 md:text-base
        ${
          isActive
            ? "bg-gray-100 font-semibold text-gray-900"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }`}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export default function Sidebar({ currentPath = "/", onNavigate }) {
  return (
    // Bottom bar on mobile, sidebar from md up
    <aside
      className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-200 bg-white
        pb-[env(safe-area-inset-bottom)]
        md:sticky md:top-0 md:h-screen md:w-56 md:shrink-0 md:border-r md:border-t-0 md:p-6"
    >
      <p className="hidden px-3 text-2xl font-bold text-red-600 md:block">
        Pinterest
      </p>

      <nav aria-label="Main" className="flex gap-1 p-2 md:mt-8 md:flex-col md:gap-2 md:p-0">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.href}
            item={item}
            isActive={currentPath === item.href}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </aside>
  );
}