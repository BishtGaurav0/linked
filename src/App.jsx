import React, { useState } from 'react';
import URLInput from './components/URLInput';
import RedirectChain from './components/RedirectChain';
import InfoPanel from './components/InfoPanel';

function App() {
  const [result, setResult] = useState({
    steps: [],
    finalUrl: '',
    isLoading: false,
    error: ''
  });

  const traceRedirects = async (url) => {
    setResult({ steps: [], finalUrl: '', isLoading: true, error: '' });
    try {
      const steps = [];
      steps.push({ url, statusText: "Analyzing...", isFinal: false });
      await new Promise((res) => setTimeout(res, 1000));
      try {
        const response = await fetch(url, { method: "HEAD" });
        steps.push({ url, status: response.status, statusText: "Checked", isFinal: true });
      } catch (err) {
        steps.push({
          url,
          status: undefined,
          statusText: "Error tracing this URL",
          isFinal: true
        });
      }
      setResult({
        steps,
        finalUrl: url,
        isLoading: false,
        error: ''
      });
    } catch {
      setResult({
        steps: [],
        finalUrl: '',
        isLoading: false,
        error: 'Failed to analyze URL'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-gray-50 to-pink-50 
                    flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-xl bg-white shadow-2xl rounded-3xl p-8">
        <header className="mb-8 text-center">
          <h1 className="font-bold text-3xl md:text-4xl text-gray-800 mb-2 tracking-tight">
            🚦 Redirect Checker
          </h1>
          <p className="text-gray-600 text-lg">See exactly where short links send you!</p>
        </header>
        <URLInput onSubmit={traceRedirects} isLoading={result.isLoading} />
        <RedirectChain result={result} />
        <InfoPanel />
      </div>
    </div>
  );
}

export default App;
