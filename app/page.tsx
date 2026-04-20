// src/app/page.tsx
"use client";

import { useSelector } from "react-redux";
import { select, Action, store } from "@/src/store";

export default function Home() {
  const searchState = useSelector(select.productSearch);

  const handleSearch = () => {
    store.dispatch(
      Action.update({
        key: "productSearch",
        data: { keyword: "Gaming Laptop" },
      }),
    );
  };

  return (
    <main className="p-10 font-sans">
      <h1 className="text-2xl font-bold mb-4">Inflancer Architecture Test</h1>

      {/* 3. Display whatever is currently inside the Redux Vault */}
      <div className="bg-gray-100 p-4 rounded-lg mb-4 text-black">
        <p>
          <strong>Current Search Keyword:</strong>{" "}
          {searchState?.data?.keyword || "Nothing searched yet!"}
        </p>
        <p>
          <strong>Current Category:</strong> {searchState?.data?.category}
        </p>
      </div>

      {/* 4. The button that fires the Action */}
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search for Gaming Laptop
      </button>
    </main>
  );
}
