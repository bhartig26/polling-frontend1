import React, { useState } from "react";

const AddPoll = ({ onAdd }) => {
  const [question, setQuestion] = useState("");

  const handleSubmit = () => {
    
    if (!question.trim()) return;

    // ✅ Default options added automatically
    const newPoll = {
      id: Date.now(),
      question,
      options: [
        { id: 1, text: "Option 1", votes: 0 },
        { id: 2, text: "Option 2", votes: 0 }
      ]
    };

    onAdd(newPoll);
    setQuestion("");
  };

  return (
    <div className="card">
      <h2>➕ Add New Poll</h2>

      <input
        type="text"
        placeholder="Add Poll"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleSubmit}>Create Poll</button>
    </div>
  );
};

export default AddPoll;