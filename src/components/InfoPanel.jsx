import React from "react";
import { FiInfo } from "react-icons/fi";

function InfoPanel() {
  return (
    <div className="mt-8 bg-gradient-to-r from-blue-100 to-pink-100 border border-blue-200 rounded-xl px-6 py-5">
      <div className="flex items-center gap-2 mb-2">
        <FiInfo className="w-6 h-6 text-blue-500"/>
        <span className="font-semibold text-gray-800">How it works</span>
      </div>
      <div className="text-gray-700 text-base">
        Enter a URL and see if it's reachable, with <span className="text-green-700 font-medium">tick</span> and <span className="text-red-700 font-medium">cross</span> icons for each result.
      </div>
    </div>
  );
}

export default InfoPanel;
