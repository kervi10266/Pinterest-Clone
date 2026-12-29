
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import PinCard from "./components/PinCard";

const images = [
  { id: 1, title: "Minimal Interior", category: "Interior", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" },
  { id: 2, title: "Nature Inspiration", category: "Nature", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600" },
  { id: 3, title: "Modern Workspace", category: "Design", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600" },
  { id: 4, title: "Architecture", category: "Design", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600" },
  { id: 5, title: "Beautiful Flowers", category: "Nature", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600" },
  { id: 6, title: "Coffee Corner", category: "Interior", image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600" },
  { id: 7, title: "Creative Design", category: "Design", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600" },
  { id: 8, title: "Travel Mood", category: "Travel", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600" },
  { id: 9, title: "Mountain Escape", category: "Travel", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600" },
  { id: 10, title: "Cozy Reading Nook", category: "Interior", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600" },
  { id: 11, title: "Forest Path", category: "Nature", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600" },
  { id: 12, title: "Colorful Studio", category: "Design", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600" },
  { id: 13, title: "Ocean View", category: "Travel", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600" },
  { id: 14, title: "Greenhouse Plants", category: "Nature", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600" },
  { id: 15, title: "Bright Living Room", category: "Interior", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600" },
  { id: 16, title: "Modern Building", category: "Design", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600" },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState([]);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const filteredImages = images.filter((item) => {
    return (
      (category === "All" || item.category === category) &&
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  const toggleSave = (id) => {
    if (saved.includes(id)) {
      setSaved(saved.filter((item) => item !== id));
    } else {
      setSaved([...saved, id]);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-5 md:p-8">
        <Navbar
          search={search}
          setSearch={setSearch}
          theme={theme}
          toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        />

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Explore Ideas
          </h1>
          <p className="mt-2 text-gray-500">
            Find inspiration for your next creation.
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto py-6">
          {["All", "Interior", "Nature", "Design", "Travel"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2 text-sm font-medium whitespace-nowrap ${
                category === item
                  ? "category-active bg-black text-white"
                  : "bg-white text-gray-700 border border-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {filteredImages.map((item) => (
            <PinCard
              key={item.id}
              item={item}
              saved={saved.includes(item.id)}
              toggleSave={toggleSave}
            />
          ))}
        </div>

        {filteredImages.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No images found.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
