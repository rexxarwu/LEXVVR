import { useState } from "react";

export default function CaseSummarizer() {
  const [caseFacts, setCaseFacts] = useState("");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const res = await fetch("/api/ai/summarize-case", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ case_facts: caseFacts, question }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <textarea
        placeholder="Enter case facts"
        value={caseFacts}
        onChange={(e) => setCaseFacts(e.target.value)}
      />

      <input
        placeholder="Enter your question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleSubmit}>Generate Summary</button>

      {result && (
        <div>
          <h3>Summary</h3>
          <p>{result.summary}</p>
          <h4>Reasoning</h4>
          <p>{result.reasoning}</p>
        </div>
      )}
    </div>
  );
}
