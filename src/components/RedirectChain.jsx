import React from "react";
import RedirectStep from "./RedirectStep";
import { FiLoader } from "react-icons/fi";
import { MdError } from "react-icons/md";

function RedirectChain({ result }) {
  if (result.isLoading) {
    return (
      <div className="py-8 text-center">
        <FiLoader className="mx-auto animate-spin text-3xl text-indigo-600 mb-3" />
        <div className="text-gray-700 font-medium">Tracing redirects...</div>
      </div>
    );
  }

  if (result.error) {
    return (
      <div className="flex items-center bg-red-50 border border-red-200 rounded-lg py-3 px-4 mb-6 text-red-600 text-center font-medium justify-center gap-2">
        <MdError className="text-xl" /> {result.error}
      </div>
    );
  }

  if (!result.steps.length) return null;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-5 text-gray-800 tracking-tight flex items-center gap-2">
        Redirect Chain
      </h2>
      <div>
        {result.steps.map((step, i) => (
          <RedirectStep key={i} step={step} stepNumber={i + 1} />
        ))}
      </div>
    </div>
  );
}

export default RedirectChain;
