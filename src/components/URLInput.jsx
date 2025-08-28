import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

function URLInput({ onSubmit, isLoading }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }
    let formattedUrl = url.startsWith("http") ? url : `https://${url}`;
    onSubmit(formattedUrl);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-blue-400">
        <FiSearch className="text-xl text-blue-400 mr-2" />
        <input
          type="text"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="Enter a URL (e.g., bit.ly/example)"
          className="w-full outline-none bg-transparent text-lg"
          disabled={isLoading}
        />
        <button
          type="submit"
          className={`ml-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-pink-600 hover:from-blue-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow transition 
           ${isLoading && "opacity-60 cursor-not-allowed"}`}
          disabled={isLoading}
        >
          {isLoading ? "Analyzing..." : "Check"}
        </button>
      </div>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}
export default URLInput;
