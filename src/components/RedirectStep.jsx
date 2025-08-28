import React from 'react';
import { MdCheckCircle, MdCancel, MdArrowForward } from 'react-icons/md';

function RedirectStep({ step, stepNumber }) {
  const isSuccess = step.status && step.status >= 200 && step.status < 400;
  const isError   = step.status && step.status >= 400 || step.error;

  return (
    <div className={`flex gap-5 items-center border-2 rounded-xl shadow-md p-5 mb-5 transition-all
      ${isSuccess ? "border-green-300 bg-green-50" : isError ? "border-red-300 bg-red-50" : "border-blue-200 bg-blue-50"}
    `}>
      <div className="flex-shrink-0">
        {isSuccess ? (
          <MdCheckCircle className="text-green-600 w-9 h-9" />
        ) : isError ? (
          <MdCancel className="text-red-600 w-9 h-9" />
        ) : (
          <MdArrowForward className="text-blue-500 w-8 h-8" />
        )}
      </div>
      <div>
        <div className="flex items-center mb-1 gap-2">
          <span className="font-semibold text-gray-800">Step {stepNumber}:</span>
          {isSuccess && (
            <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-semibold gap-1">
              <MdCheckCircle className="w-4 h-4" /> Success
            </span>
          )}
          {isError && (
            <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 text-xs rounded font-semibold gap-1">
              <MdCancel className="w-4 h-4" /> Error
            </span>
          )}
        </div>
        <div className="font-mono text-gray-700 break-all">{step.url}</div>
        {step.statusText && (
          <div className="mt-1 text-sm text-gray-600">{step.statusText}</div>
        )}
        {step.error && (
          <div className="text-red-600 text-sm mt-1 font-medium">{step.error}</div>
        )}
      </div>
    </div>
  );
}
export default RedirectStep;
