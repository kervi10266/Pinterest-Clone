
function PinCard({ item, saved, toggleSave }) {
  return (
    <div className="group mb-4 break-inside-avoid">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.title}
          className="w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <button
          onClick={() => toggleSave(item.id)}
          className={`absolute right-3 top-3 rounded-full px-4 py-2 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100 ${
            saved ? "bg-black" : "bg-red-600"
          }`}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      <h3 className="mt-2 font-semibold text-gray-800">
        {item.title}
      </h3>

      <p className="text-sm text-gray-500">
        {item.category}
      </p>
    </div>
  );
}

export default PinCard;
