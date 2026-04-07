import React, { useState } from "react";

const VotePanel = ({ poll, onVote, selectedOption, onAddOption }) => {
  const [newOption, setNewOption] = useState("");
  const [selected, setSelected] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmitVote = () => {
    if (!selected) return;

    onVote(poll.id, selected);

    // ✅ Show popup
    setShowPopup(true);

    // Auto hide after 2 sec
    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };

  const handleAddOption = () => {
    if (!newOption.trim()) return;
    onAddOption(poll.id, newOption);
    setNewOption("");
  };

  return (
    <div className="card">
      <h2>🗳 Vote</h2>
      <p className="question">{poll.question}</p>

      {/* Select Option */}
      {poll.options.map((opt) => (
        <button
          key={opt.id}
          className={`vote-btn ${
            selected === opt.id ? "active" : ""
          }`}
          onClick={() => setSelected(opt.id)}
        >
          {opt.text}
        </button>
      ))}

      {/* Submit Vote */}
      <button
        style={{ marginTop: "10px" }}
        onClick={handleSubmitVote}
      >
        ✅ Submit Vote
      </button>

    

      {/* ✅ Popup */}
      {showPopup && (
        <div className="popup">
          ✅ Vote Submitted!
        </div>
      )}
    </div>
  );
};

export default VotePanel;